/**
 * The songs behind the spinning record: one well-known track from each of these albums.
 * To add one, copy the song's link in Spotify; the id is the part after "/track/".
 */
export type Track = { id: string; song: string; artist: string; album: string; year: number };

export const TRACKS: readonly Track[] = [
  { id: "4eQO9RHTjYT1O9DTuZLj9v", song: "Blinding Lights", artist: "The Weeknd", album: "After Hours", year: 2020 },
  { id: "1aXd53glkFxrsuNi68oj1p", song: "Devil in a New Dress", artist: "Kanye West", album: "My Beautiful Dark Twisted Fantasy", year: 2010 }, // the clean edit
  { id: "7J1uxwnxfQLu4APicE5Rnj", song: "Billie Jean", artist: "Michael Jackson", album: "Thriller", year: 1982 },
  { id: "5TDZyWDfbQFQJabbPwImVY", song: "Dreams", artist: "Fleetwood Mac", album: "Rumours", year: 1977 },
  { id: "2EqlS6tkEnglzr7tkKAAYD", song: "Come Together", artist: "The Beatles", album: "Abbey Road", year: 1969 },
  { id: "0vFOzaXqZHahrZp6enQwQb", song: "Money", artist: "Pink Floyd", album: "The Dark Side of the Moon", year: 1973 },
  { id: "34b3a3Pz9Jlz0092LMyNAB", song: "What's Going On", artist: "Marvin Gaye", album: "What's Going On", year: 1971 },
  { id: "5ghIJDpPoe3CfHMGu71E6T", song: "Smells Like Teen Spirit", artist: "Nirvana", album: "Nevermind", year: 1991 },
  { id: "30FURVTCpbKyykjSEQzGkH", song: "Back to Black", artist: "Amy Winehouse", album: "Back to Black", year: 2006 },
  { id: "69kOkLUCkxIZYexIgSG8rq", song: "Get Lucky", artist: "Daft Punk", album: "Random Access Memories", year: 2013 },
  { id: "5FVd6KXrgO9B3JPmC8OPst", song: "Do I Wanna Know?", artist: "Arctic Monkeys", album: "AM", year: 2013 },
  { id: "2HbKqm4o0w5wEeEFXm2sD4", song: "Money Trees", artist: "Kendrick Lamar", album: "good kid, m.A.A.d city", year: 2012 },
];

export function trackUri(track: Track): string {
  return `spotify:track:${track.id}`;
}

export function trackUrl(track: Track): string {
  return `https://open.spotify.com/track/${track.id}`;
}

function shuffle(tracks: readonly Track[]): Track[] {
  const pile = [...tracks];
  for (let i = pile.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pile[i], pile[j]] = [pile[j], pile[i]];
  }
  return pile;
}

/** Returns a function that deals the tracks in random order, with no repeats until all have played. */
export function createDeck() {
  let pile: Track[] = [];
  let last: Track | undefined;
  return function draw(): Track {
    if (pile.length === 0) {
      pile = shuffle(TRACKS);
      // never the same song twice in a row, also across two rounds
      if (pile[pile.length - 1] === last) pile.reverse();
    }
    last = pile.pop()!;
    return last;
  };
}
