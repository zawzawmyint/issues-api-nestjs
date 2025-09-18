import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

import { IssueStatus, Priority } from '@prisma/client';
import { CreateIssueDto } from './dto/create-issue.dto/create-issue.dto';
import { UpdateIssueDto } from './dto/update-issue.dto/update-issue.dto';

@Injectable()
export class IssuesService {
  constructor(private prisma: PrismaService) {}

  async create(createIssueDto: CreateIssueDto, currentUser: any) {
    // Verify assignee exists if provided
    if (createIssueDto.assignedToId) {
      const assignee = await this.prisma.user.findUnique({
        where: { id: createIssueDto.assignedToId },
      });

      if (!assignee) {
        throw new NotFoundException(
          `Assignee with ID ${createIssueDto.assignedToId} not found`,
        );
      }
    }

    const issue = await this.prisma.issue.create({
      data: {
        ...createIssueDto,
        createdById: currentUser.id,
      },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    return issue;
  }

  async findAll(currentUser: any, status?: IssueStatus, priority?: Priority) {
    const where: {
      status?: IssueStatus;
      priority?: Priority;
      OR?: {
        createdById?: string;
        assignedToId?: string;
      }[];
    } = {};

    if (status) {
      where.status = status;
    }

    if (priority) {
      where.priority = priority;
    }

    // Allowed all roles to see all issues
    // if (currentUser.role === 'USER') {
    //   where.OR = [
    //     { createdById: currentUser.id as string },
    //     { assignedToId: currentUser.id as string },
    //   ];
    // }

    return this.prisma.issue.findMany({
      where,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string, currentUser: any) {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (!issue) {
      throw new NotFoundException(`Issue with ID ${id} not found`);
    }

    // Allowed all roles to see issue details
    // if (currentUser.role === 'USER') {
    //   if (
    //     issue.createdById !== currentUser.id &&
    //     issue.assignedToId !== currentUser.id
    //   ) {
    //     throw new BadRequestException(
    //       'You can only view issues you created or are assigned to',
    //     );
    //   }
    // }

    return issue;
  }

  async update(id: string, updateIssueDto: UpdateIssueDto, currentUser: any) {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
      include: {
        createdBy: true,
      },
    });

    if (!issue) {
      throw new NotFoundException(`Issue with ID ${id} not found`);
    }

    if (currentUser.role === 'USER') {
      if (
        issue.createdById !== currentUser.id &&
        issue.assignedToId !== currentUser.id
      ) {
        throw new BadRequestException(
          'You can only update issues you created or are assigned to',
        );
      }
    }

    // Verify assignee exists if provided
    if (updateIssueDto.assignedToId) {
      const assignee = await this.prisma.user.findUnique({
        where: { id: updateIssueDto.assignedToId },
      });

      if (!assignee) {
        throw new NotFoundException(
          `Assignee with ID ${updateIssueDto.assignedToId} not found`,
        );
      }
    }

    const updatedIssue = await this.prisma.issue.update({
      where: { id },
      data: updateIssueDto,
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        assignedTo: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    return updatedIssue;
  }

  async remove(id: string, currentUser: any) {
    const issue = await this.prisma.issue.findUnique({
      where: { id },
    });

    if (!issue) {
      throw new NotFoundException(`Issue with ID ${id} not found`);
    }

    if (currentUser.role === 'USER') {
      if (issue.createdById !== currentUser.id) {
        throw new BadRequestException('You can only delete issues you created');
      }
    }

    await this.prisma.issue.delete({
      where: { id },
    });

    return { message: 'Issue deleted successfully' };
  }

  async findByUser(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(`User with ID ${userId} not found`);
    }

    return {
      created: await this.prisma.issue.findMany({
        where: { createdById: userId },
        include: {
          assignedTo: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      assigned: await this.prisma.issue.findMany({
        where: { assignedToId: userId },
        include: {
          createdBy: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
    };
  }
}
