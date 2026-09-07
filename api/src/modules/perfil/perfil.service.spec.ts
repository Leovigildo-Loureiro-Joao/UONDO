import { Test, TestingModule } from '@nestjs/testing';
import { PerfilService } from './perfil.service';
import { PerfilRepository } from './perfil.repository';

describe('PerfilService', () => {
  let service: PerfilService;
  let repository: { findByEmail: jest.Mock };

  beforeEach(async () => {
    repository = { findByEmail: jest.fn() };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PerfilService,
        { provide: PerfilRepository, useValue: repository },
      ],
    }).compile();

    service = module.get<PerfilService>(PerfilService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('verifyAccountDontExistsByEmail', () => {
    it('should return false when user exists', async () => {
      repository.findByEmail.mockResolvedValue({ id: '1', email: 'a@a.com' });
      const result = await service.verifyAccountDontExistsByEmail('a@a.com');
      expect(repository.findByEmail).toHaveBeenCalledWith('a@a.com');
      expect(result).toBe(false);
    });

    it('should return true when user is falsy (null)', async () => {
      // Service does `return !user` so if repository returns null -> true
      repository.findByEmail.mockResolvedValue(null);
      const result = await service.verifyAccountDontExistsByEmail('notfound@a.com');
      expect(result).toBe(true);
    });

    it('should return true when user is undefined', async () => {
      repository.findByEmail.mockResolvedValue(undefined);
      const result = await service.verifyAccountDontExistsByEmail('x@x.com');
      expect(result).toBe(true);
    });

    it('should propagate exception when repository throws (e.g. NotFoundException)', async () => {
      repository.findByEmail.mockRejectedValue(new Error('NotFound'));
      await expect(service.verifyAccountDontExistsByEmail('a@a.com')).rejects.toThrow('NotFound');
    });
  });
});
