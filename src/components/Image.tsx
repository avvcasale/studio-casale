import type { ImgHTMLAttributes } from "react";

type ImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string;
  fill?: boolean;
  preload?: boolean;
};

export default function Image({
  fill = false,
  preload = false,
  className = "",
  ...props
}: ImageProps) {
  return (
    <img
      {...props}
      className={`${fill ? "absolute inset-0 h-full w-full" : ""} ${className}`}
      loading={preload ? "eager" : props.loading}
      fetchPriority={preload ? "high" : props.fetchPriority}
    />
  );
}
