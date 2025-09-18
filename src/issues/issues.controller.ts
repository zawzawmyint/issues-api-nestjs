import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';
import { IssuesService } from './issues.service';
import { IssueStatus, Priority, UserRole } from '@prisma/client';
import { CreateIssueDto } from './dto/create-issue.dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto/update-issue.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth/jwt-auth.guard';
import { RolesGuard } from 'src/auth/guards/roles/roles.guard';
import { CurrentUser } from 'src/auth/decorators/current-user/current-user.decorator';
import { Roles } from 'src/auth/decorators/roles/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('issues')
export class IssuesController {
  constructor(private readonly issuesService: IssuesService) {}

  @Post()
  create(
    @Body(ValidationPipe) createIssueDto: CreateIssueDto,
    @CurrentUser() currentUser: any,
  ) {
    return this.issuesService.create(createIssueDto, currentUser);
  }

  @Get()
  findAll(
    @CurrentUser() currentUser: any,
    @Query('status') status?: IssueStatus,
    @Query('priority') priority?: Priority,
  ) {
    return this.issuesService.findAll(currentUser, status, priority);
  }

  @Get('user/:userId')
  @Roles(UserRole.ADMIN, UserRole.MANAGER)
  findByUser(@Param('userId') userId: string) {
    return this.issuesService.findByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @CurrentUser() currentUser: any) {
    return this.issuesService.findOne(id, currentUser);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateIssueDto: UpdateIssueDto,
    @CurrentUser() currentUser: any,
  ) {
    return this.issuesService.update(id, updateIssueDto, currentUser);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @CurrentUser() currentUser: any) {
    return this.issuesService.remove(id, currentUser);
  }
}
