import { Controller, Get, Post, Put, Delete, UseGuards, Request, Body, Param, ParseIntPipe } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService, type User } from '../users/users.service';

@Controller('dashboard')
@UseGuards(AuthGuard('jwt'))
export class DashboardController {
  constructor(private usersService: UsersService) { }

  @Get('stats')
  getStats(@Request() req: any) {
    // Data stats berbeda tergantung role
    const base = {
      totalUsers: 1284, mrr: 8420,
      churnRate: 2.1, activeTenants: 47
    };
    if (req.user.role === 'viewer') {
      return { ...base, mrr: 'hidden' }; // viewer tidak lihat MRR
    }
    return base;
  }

  @Get('team')
  getTeam(@Request() req: any) {
    return {
      members: this.usersService.findByTenant(req.user.tenantId),
      canEdit: req.user.role === 'admin' || req.user.role === 'member',
      canDelete: req.user.role === 'admin',
      canInvite: req.user.role === 'admin',
    };
  }

  @Post('team/invite')
  inviteUser(@Body() body: Partial<User> & { name: string; email: string; role: string }, @Request() req: any) {
    if (req.user.role !== 'admin') {
      return { error: 'Forbidden — only admin can invite users' };
    }
    return this.usersService.addUser(body);
  }

  @Put('team/:id')
  editUser(@Param('id', ParseIntPipe) id: number, @Body() body: Partial<User>, @Request() req: any) {
    if (req.user.role === 'viewer') {
      return { error: 'Forbidden — viewers cannot edit' };
    }
    return this.usersService.updateUser(id, body);
  }

  @Delete('team/:id')
  removeUser(@Param('id', ParseIntPipe) id: number, @Request() req: any) {
    if (req.user.role !== 'admin') {
      return { error: 'Forbidden — only admin can delete users' };
    }
    const success = this.usersService.deleteUser(id);
    return { success };
  }
}
