import Image from "next/image"

type Props = {
  src: string /*endereço da img*/
  alt?: string /*Descrição da img. ? é opcional.*/
}

export default function Avatar({ src, alt }: Props) {
  if (!src){
    return <div className="w-10 h-10 bg-gray-300 rounded-full" />;
  }
  return(
    <div className="w-10 h-[40px] relative">
      <Image
        src={src}
        alt={alt || ""}
        fill
        className="rounded-full object-cover border"
      />
    </div>
  )
}