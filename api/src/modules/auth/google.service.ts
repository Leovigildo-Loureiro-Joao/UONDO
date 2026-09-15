import { ForbiddenException, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OAuth2Client } from 'google-auth-library';

export interface GooglePayload {
  sub: string;
  email: string;
  email_verified: boolean;
  name: string;
  picture?: string;
}

@Injectable()
export class GoogleService {
  private client: OAuth2Client;
  private clientId: string;

  constructor(private config: ConfigService) {
    this.clientId = this.config.getOrThrow<string>('GOOGLE_CLIENT_ID');
    this.client = new OAuth2Client(this.clientId);
  }

  async verify(idToken: string): Promise<GooglePayload> {
    try {
      const ticket = await this.client.verifyIdToken({
        idToken,
        audience: this.clientId,
      });
      const payload = ticket.getPayload();
      if (!payload || !payload.sub || !payload.email) {
        throw new ForbiddenException('Invalid Google token');
      }
      if (payload.email_verified === false) {
        throw new ForbiddenException('Google email not verified');
      }
      return {
        sub: payload.sub,
        email: payload.email,
        email_verified: payload.email_verified ?? true,
        name: payload.name ?? payload.email,
        picture: payload.picture,
      };
    } catch (e: any) {
      if (e instanceof ForbiddenException) throw e;
      throw new ForbiddenException('Invalid Google token');
    }
  }
}
