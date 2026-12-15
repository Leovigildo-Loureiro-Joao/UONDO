import { Injectable } from '@nestjs/common';

import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { ConfigService } from '@nestjs/config';
import { PrismaClient } from 'generated/prisma/client';


@Injectable()
export class PrismaService extends PrismaClient {
    constructor(config:ConfigService) {
        const pool = new pg.Pool({ connectionString: config.get("DATABASE_URL") });
        const adapter = new PrismaPg(pool);
        super({ adapter }) 
    }
}
