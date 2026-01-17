import { HealthService } from "../../health/health.service";
import { HealthStatusDto } from "../../domain/health/health-status.dto";

export class HealthUseCase {
  constructor(private readonly healthService: HealthService) {}

  checkHealth(): HealthStatusDto {
    const status = this.healthService.checkHealth();
    return {
      status,
      timestamp: new Date().toISOString(),
    };
  }
}
