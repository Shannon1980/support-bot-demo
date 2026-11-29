import { openai } from "@ai-sdk/openai";
import { cosineSimilarity, embed, embedMany } from "ai";
import { knowledgeBase } from "@/lib/knowledge";

export type Chunk = { section: string; text: string };

const chunks: Chunk[] = knowledgeBase
  .split(/\n(?=## )/)
  .filter((s) => s.startsWith("## "))
  .map((s) => ({ section: s.slice(3, s.indexOf("\n")).trim(), text: s.trim() }));

// Semantic search when an OpenAI key is present, keyword search otherwise so the demo runs with zero setup
export const retrievalMode = process.env.OPENAI_API_KEY ? "embeddings" : "keyword";

const embeddingModel = openai.embedding("text-embedding-3-small");

let vectors: Promise<number[][]> | undefined;
const getVectors = () =>
  (vectors ??= embedMany({ model: embeddingModel, values: chunks.map((c) => c.text) }).then(
    (r) => r.embeddings,
    (err) => {
      vectors = undefined;
      throw err;
    },
  ));

const STOPWORDS = new Set("the and for are you your with what how much does can have has that this from when will not any our get per is it do of to in on a an i my me we up".split(" "));

const tokenize = (text: string) =>
  (text.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter((t) => !STOPWORDS.has(t))
    // crude stem so "cancellation" hits "cancel" and "policy" hits "policies"
    .map((t) => t.replace(/(ing|es|s)$/, "").slice(0, 5))
    .filter((t) => t.length > 1);

const keywordScores = (query: string) => {
  const terms = new Set(tokenize(query));
  return chunks.map((c) => {
    const words = new Set(tokenize(c.text));
    return [...terms].filter((t) => words.has(t)).length;
  });
};

const embeddingScores = async (query: string) => {
  const [docs, { embedding }] = await Promise.all([getVectors(), embed({ model: embeddingModel, value: query })]);
  return docs.map((d) => cosineSimilarity(d, embedding));
};

export async function searchKnowledge(query: string, k = 3): Promise<Chunk[]> {
  const semantic = retrievalMode === "embeddings";
  const scores = semantic ? await embeddingScores(query) : keywordScores(query);
  return chunks
    .map((chunk, i) => ({ chunk, score: scores[i] }))
    .filter(({ score }) => score > (semantic ? 0.2 : 0))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(({ chunk }) => chunk);
}
