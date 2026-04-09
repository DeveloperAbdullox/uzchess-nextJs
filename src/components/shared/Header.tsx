import Image from "next/image";

export default function Header() {
    return (
        // 1. Ota div: elementni o'rtaga olish va chetlardan masofa saqlash uchun
        <div className="w-full px-5 mt-10">

            {/* 2. Article: aniq 1400px emas, max-w ishlatamiz */}
            <article className="max-w-[1400px] mx-auto h-[76px] bg-[var(--dark-grey)] rounded-lg border border-[#313942] flex items-center">

                {/* 3. Ichki qism: rasm va matn uchun */}
                <div className="flex items-center gap-5 px-6">
                    <Image
                        src="/Frame 427318621 (1).svg"
                        alt="icon"
                        width={104}
                        height={20}
                    />
                    <p className="text-white font-medium">O'zbekcha</p>
                </div>

            </article>
        </div>
    )
}