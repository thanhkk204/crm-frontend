/* eslint-disable node/prefer-global/buffer */
import type { NextRequest } from 'next/server';
import type { IncomingMessage } from 'node:http';
import { ServerResponse } from 'node:http';
import { Readable } from 'node:stream';
import { API_URL } from '@/constants/server';
import { createProxyMiddleware } from 'http-proxy-middleware';

export const runtime = 'nodejs';

async function handleRequest(req: NextRequest): Promise<void | Response> {
  return new Promise((resolve) => {
    const url = new URL(req.url);
    const search = url.search || '';
    const readable = Readable.from((req.body as any) ?? []);
    const nodeReq = Object.assign(readable, {
      url: url.pathname + search,
      method: req.method,
      headers: Object.fromEntries(req.headers.entries()),
    }) as IncomingMessage;

    const nodeRes = new ServerResponse(nodeReq);
    const chunks: any[] = [];

    nodeRes.write = (chunk: any) => {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      return true;
    };

    nodeRes.end = function (this: ServerResponse, chunk: any): ServerResponse {
      if (chunk) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }

      const status = nodeRes.statusCode || 200;
      const noBodyStatus = [204, 304];
      const body = noBodyStatus.includes(status) ? null : Buffer.concat(chunks);

      const response = new Response(body, {
        status,
        headers: Object.fromEntries(Object.entries(nodeRes.getHeaders()).map(([k, v]) => [k, String(v)])),
      });

      resolve(response);
      return this;
    };

    const proxy = createProxyMiddleware({
      target: API_URL, // đổi domain ở đây
      changeOrigin: true,
      selfHandleResponse: false,
      autoRewrite: false,
      // không cần pathRewrite vì bạn đã build lại pathname thủ công
    });

    proxy(nodeReq as any, nodeRes, () => {});
  });
}

export const GET = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
