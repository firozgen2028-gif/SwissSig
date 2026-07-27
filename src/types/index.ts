export interface ArticleDTO {
  id: string;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  sourceName: string | null;
  author: string | null;
  publishedAt: string;
}

export class ApiError extends Error {
  status: number;
  code: string;
  fields?: Record<string, string>;

  constructor(status: number, code: string, message: string, fields?: Record<string, string>) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      userId?: string;
      userEmail?: string;
    }
  }
}
