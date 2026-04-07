export type TextCard = Readonly<{
  id: string;
  variant: "text";
  name: string;
  role: string;
  quote: string;
  avatarSrc: string;
  avatarAlt: string;
}>;

export type VideoCard = Readonly<{
  id: string;
  variant: "video";
  name: string;
  role: string;
  backgroundSrc: string;
  avatarSrc: string;
  avatarAlt: string;
  backgroundAlt: string;
}>;

export type TestimonialItem = TextCard | VideoCard;
