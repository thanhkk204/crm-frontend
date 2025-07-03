import { handleRequest } from '@/helpers/handle-request';

export const runtime = 'nodejs';

const handler = await handleRequest();

export const GET = handler;
// export const POST = handler;
// export const PUT = handler;
// export const PATCH = handler;
// export const DELETE = handler;
