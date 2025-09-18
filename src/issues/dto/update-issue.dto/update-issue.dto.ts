import { PartialType } from '@nestjs/mapped-types';
import { CreateIssueDto } from '../create-issue.dto/create-issue.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { IssueStatus } from '@prisma/client';

export class UpdateIssueDto extends PartialType(CreateIssueDto) {
  @IsOptional()
  @IsEnum(IssueStatus)
  status?: IssueStatus;
}
