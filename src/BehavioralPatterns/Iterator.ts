interface iterator<T> {
  hasNext(): boolean;
  next(): T;
}

class PlayList {
  private songs: string[] = [];

  addSong(song: string) {
    this.songs.push(song);
  }

  getSongAt(index: number) {
    return this.songs[index];
  }

  getSongs() {
    return this.songs;
  }
}

class ReversePlayList implements iterator<string> {
  private playList: PlayList;
  private index: number;
  constructor(playList: PlayList) {
    this.playList = playList;
    this.index = this.playList.getSongs().length-1;
  }

  hasNext(): boolean {
    return this.index >= 0;
  }

  next(): string {
    return this.playList.getSongAt(this.index--);
  }
}


export const iterator_main = ()=>{
    const myPlayList = new PlayList();
    myPlayList.addSong("song1");
    myPlayList.addSong("song2");
    myPlayList.addSong("song3");
    myPlayList.addSong("song4");

    const reversePlay = new ReversePlayList(myPlayList);

    while(reversePlay.hasNext()){
        console.log(reversePlay.next());
    }

}