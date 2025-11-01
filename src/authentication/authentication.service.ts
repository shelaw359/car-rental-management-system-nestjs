import { Injectable, UnauthorizedException, ConflictException, Inject } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UserService } from '../users/users.service';
import { RegisterDto } from 'src/dto/register.dto'; 
import * as bcrypt from 'bcrypt';
import { MyLogger } from 'src/logger/logger.service'; 
@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private configService: ConfigService,
    @Inject(MyLogger) private readonly logger: MyLogger,
  ) {}

  async validateUser(email: string, password: string): Promise<any> {
    this.logger.log(`Validating user: ${email}`, 'AuthService');
    
    const user = await this.userService.findByEmail(email);
    if (!user) {
      this.logger.warn(`User not found: ${email}`, 'AuthService');
      return null;
    }

    // DEBUG: Password comparison details
    this.logger.debug(`Input password: "${password}"`, 'AuthService');
    this.logger.debug(`Stored hash: ${user.password}`, 'AuthService');
    this.logger.debug(`Password length: ${password.length}`, 'AuthService');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    // DEBUG: Log the comparison result
    this.logger.debug(`Password comparison result: ${isPasswordValid}`, 'AuthService');
    
    if (!isPasswordValid) {
      this.logger.error(`Invalid password for user: ${email}`, 'AuthService');
      this.logger.error(`Expected hash: ${user.password}`, 'AuthService');
      return null;
    }

    if (!user.isActive) {
      this.logger.warn(`Attempt to login to deactivated account: ${email}`, 'AuthService');
      throw new UnauthorizedException('Account is deactivated');
    }

    this.logger.log(`User validated successfully: ${email}`, 'AuthService');
    return {
      userId: user.userId,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      address: user.address,
      driverLicenseNumber: user.driverLicenseNumber,
      role: user.role,
      isActive: user.isActive,
    };
  }

  async register(registerDto: RegisterDto) {
    this.logger.log(`Registration attempt: ${registerDto.email}`, 'AuthService');
    
    const existingUser = await this.userService.findByEmail(registerDto.email);
    if (existingUser) {
      this.logger.error(`Email already exists: ${registerDto.email}`, '', 'AuthService');
      throw new ConflictException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.userService.create({
      ...registerDto,
      password: hashedPassword,
    });

    this.logger.log(`User registered successfully: ${user.userId}`, 'AuthService');
    return {
      userId: user.userId,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      address: user.address,
      driverLicenseNumber: user.driverLicenseNumber,
      role: user.role,
      isActive: user.isActive,
    };
  }

  async login(user: any) {
    this.logger.log(`Login successful, generating tokens for: ${user.email}`, 'AuthService');
    
    const payload = { 
      email: user.email, 
      sub: user.userId,
      role: user.role 
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(payload, { expiresIn: '7d' });

    this.logger.log(`Tokens generated for user: ${user.email}`, 'AuthService');
    return {
      access_token: accessToken,
      refresh_token: refreshToken,
      user: {
        userId: user.userId,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      },
    };
  }

  async refreshToken(refreshToken: string) {
    this.logger.log('Refresh token attempt', 'AuthService');
    
    try {
      const payload = this.jwtService.verify(refreshToken);
      const user = await this.userService.findOne(payload.sub);

      if (!user || !user.isActive) {
        this.logger.error('Invalid refresh token - user not found or inactive', '', 'AuthService');
        throw new UnauthorizedException('Invalid refresh token');
      }

      const newPayload = { 
        email: user.email, 
        sub: user.userId,
        role: user.role 
      };

      const accessToken = this.jwtService.sign(newPayload);

      this.logger.log(`Refresh token successful for user: ${user.email}`, 'AuthService');
      return {
        access_token: accessToken,
      };
    } catch (error) {
      this.logger.error('Invalid refresh token', error.stack, 'AuthService');
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  // Helper method for login endpoint
  async loginWithCredentials(email: string, password: string) {
    this.logger.log(`Login attempt: ${email}`, 'AuthService');
    
    const user = await this.validateUser(email, password);
    if (!user) {
      this.logger.error(`Invalid credentials: ${email}`, '', 'AuthService');
      throw new UnauthorizedException('Invalid credentials');
    }
    
    this.logger.log(`Login successful: ${email}`, 'AuthService');
    return this.login(user);
  }
}