import { setRequestLocale } from "next-intl/server";
import { requireArtist } from "@/lib/auth/artist";
import { ProfileForm } from "@/components/account/ProfileForm";

type Props = { params: Promise<{ locale: string }> };

export default async function ProfilePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { profile } = await requireArtist(locale);

  return <ProfileForm profile={profile} />;
}
