import { Controller, Get } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { HealthService } from "./health.service";
import { HealthStatusDto } from "@/domain/health/health-status.dto";

@ApiTags("Health")
@Controller("health")
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get("check")
  @ApiOperation({ summary: "Checagem de saúde da API" })
  @ApiResponse({
    status: 200,
    description: "Status da saúde retornado.",
    type: HealthStatusDto,
  })
  checkHealth(): HealthStatusDto {
    return {
      status: this.healthService.checkHealth(),
      timestamp: new Date().toISOString(),
    };
  }
}
