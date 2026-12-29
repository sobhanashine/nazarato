import next from "../.open-next/worker.js";
import pages from "../.public-documents.json";
import { publicDocument } from "./documents";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "../.open-next/worker.js";

const worker = {
  fetch(request, env, ctx) {
    return publicDocument(request, pages) ?? next.fetch(request, env, ctx);
  },
};

export default worker;
