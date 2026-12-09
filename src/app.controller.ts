import { Body, Controller, Get, Param, Post, Render } from '@nestjs/common';
import { AppService } from './app.service.js';
import { SendMessageDTO } from './dtos/SendMessage.dto.js';
import { LikeDTO } from './dtos/like.dto.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  @Render('index')
  getHello() {
    return {
      title: 'My First NestJS App'
    }
  }
  @Get("channels/:id")
  getChannel(@Param("id") channelId: string){
    return this.appService.getChannel(Number(channelId))

  }

  @Post("/channels/:id/send")
  sendmessagetoChannel(@Param('id') channelId: string, @Body() body: SendMessageDTO) {
    return this.appService.sendMeesagetoChannel(body.senderId, Number(channelId), body.content);
  }

  @Post("/messages/:id/like")
  likeMessage(@Param("id") messageId: string, @Body() body: LikeDTO) {
    return this.appService.likeMessage(Number(messageId), body.userId)
  }
}
