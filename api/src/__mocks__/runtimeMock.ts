export const Decimal = class {};
export const PrismaClientKnownRequestError = class extends Error {
  code: string;
  constructor(message: string, meta: any) {
    super(message);
    this.code = meta?.code || '';
    (this as any).meta = meta?.meta;
  }
};
export default {};
