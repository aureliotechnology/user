import { ApiProperty } from "@nestjs/swagger";

export class HealthStatusDto {
  @ApiProperty({ example: "ok", description: "Status da saúde da API" })
  status!: string;

  @ApiProperty({
    example: "2025-08-17T00:00:00.000Z",
    description: "Timestamp da checagem de saúde",
  })
  timestamp!: string;
}
