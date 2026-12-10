import Image from "next/image";

export default function Brand() {
  return (
    <a className="brand" href="https://keshavbansal.in">
      <Image src="/logo.png" alt="Keshav Tech Ai logo" width={52} height={52} priority />
      <span>
        <b>KESHAV TECH AI</b>
        <small>@keshav.techai</small>
      </span>
    </a>
  );
}
