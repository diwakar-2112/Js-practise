import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('game');


  
  usersArray=signal([
    {id:1,name:'first',score:0},
    {id:2,name:'second',score:0},
    {id:3,name:'third',score:0},
    {id:4,name:'fourth',score:0},
    {id:5,name:'fifth',score:0},
  ])
  winningAmount=20;
  gamewon=signal(false);
  currPlayerIndex = signal(0);
  isRolling = signal(false);

  shuflleNumbers() {
    return Math.floor((Math.random() * 6) + 1);
  }
  shuffleValue=signal(0);
rollDice() {
  if (this.gamewon() || this.isRolling()) {
    return;
  }

  this.isRolling.set(true);

  let rolls = 0;
  const interval = setInterval(() => {
    this.shuffleValue.set(Math.floor(Math.random() * 6) + 1);
    rolls++;

    if (rolls === 8) {
      clearInterval(interval);

      const dice = this.shuflleNumbers();
      this.shuffleValue.set(dice);

      const currIdx = this.currPlayerIndex();

      this.usersArray.update(players =>
        players.map((player, index) =>
          index === currIdx
            ? { ...player, score: player.score + dice }
            : player
        )
      );
      

      const score = this.usersArray()[currIdx].score;

      if (score >= this.winningAmount) {
        this.gamewon.set(true);
        setTimeout(() => {
          alert(`Hurrray! Player ${this.usersArray()[currIdx].name} won the game.`);
        }, 300);
        this.isRolling.set(false);
        return;
      }
      this.isRolling.set(false);
      if(dice==6){
        return;
      }
      // next turn
      this.currPlayerIndex.update(v =>
        v < this.usersArray().length - 1 ? v + 1 : 0
      );

      
    }
  }, 100);
}

  resetGame() {
  // reset players score
  this.usersArray.update(players =>
    players.map(player => ({
      ...player,
      score: 0
    }))
  );

  // reset game state
  this.currPlayerIndex.set(0);
  this.shuffleValue.set(0);
  this.gamewon.set(false);
}



}
