export interface Action {
  type: string
  data: string
}

export interface Item {
  url: string;
  shortUrl: string;
  views: number;
}

export interface State {
  items: Item[]
}
