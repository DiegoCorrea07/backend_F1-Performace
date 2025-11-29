import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';

@Injectable()
export class AdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    
    if (!user) {
      throw new ForbiddenException('No user found');
    }

    const hasAdminRole = user.roles?.includes('admin') || user.roles?.includes('realm-admin');
    
    if (!hasAdminRole) {
      throw new ForbiddenException('Admin role required');
    }
    
    return true;
  }
}
