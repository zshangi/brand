
type Subtitle = {
  title: string;
  desc: string;
  image: string;
  href:string
};


export type MainBox = {
  id: number;
  boxTitle: string;
  title1: string;
  title2: string;
  title3: string;
  title4: string;
  desc?: string;
  href: string;
  picFloat: string;
  textFloat: string;
  image: string;
  subtitle:Subtitle[]; 
};
