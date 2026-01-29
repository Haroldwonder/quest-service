import { Module } from '@nestjs/common';
import { MatchmakingModule } from './matchmaking/matchmaking.module';
import { QueueModule } from './queue/queue.module';
import { MatchModule } from './match/match.module';
import { PlayerModule } from './player/player.module';

@Module({
  imports: [
    MatchmakingModule,
    QueueModule,
    MatchModule,
    PlayerModule,
  ],
})
export class AppModule {}
