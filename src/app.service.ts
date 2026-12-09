import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service.js';

@Injectable()
export class AppService {
  constructor(private readonly db: PrismaService) { };


  getChannel(channelId: number) {
    return this.db.channel.findUniqueOrThrow({
      where: { id: channelId },
      include: {
        messages: {
          include: {
            sender: true,
            likedBy: true
          }
        }
      }
    })
  }


  likeMessage(messageId: number, userId: number) {
    return this.db.message.update({
      where: { id: messageId },
      data: {
        likedBy: {
          connect: {
            id: userId
          }
        }
      }
    })
  }


  sendMeesagetoChannel(senderId: number, channelId: number, content: string) {
    return this.db.message.create({ data: { senderId, channelId, content } })
  }


  getHello(): string {
    return 'Hello World!';
  }
}
