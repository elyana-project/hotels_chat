import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Users, Gift, Copy, Share2, DollarSign, TrendingUp } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import wmtAsset6 from "@/assets/wmt-asset-6.png";

export default function Referral() {
  const { t } = useTranslation();
  const referralLink = "https://wmtai.com/ref/abc123xyz";

  const copyLink = async () => {
    await navigator.clipboard.writeText(referralLink);
    toast({
      title: t("apiKeys.copied"),
    });
  };

  const stats = [
    { label: "Total Referrals", value: "24", icon: Users },
    { label: "Earnings", value: "$128.50", icon: DollarSign },
    { label: "Pending", value: "$32.00", icon: TrendingUp },
    { label: "Rewards Used", value: "8", icon: Gift },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">{t("referral.title")}</h1>
        <p className="text-muted-foreground">
          Invite friends and earn credits
        </p>
      </div>

      {/* Referral Link Card */}
      <Card className="relative overflow-hidden">
        <CardContent className="p-6">
          <div className="flex items-center gap-6">
            <div className="flex-1">
              <h3 className="text-xl font-semibold gradient-text mb-2">
                Share your referral link
              </h3>
              <p className="text-muted-foreground mb-4">
                Earn 20% commission on all payments made by your referrals for the first year!
              </p>
              <div className="flex gap-2">
                <Input
                  value={referralLink}
                  readOnly
                  className="font-mono text-sm"
                />
                <Button
                  onClick={copyLink}
                  className="gradient-bg hover:opacity-90"
                >
                  <Copy className="h-4 w-4 mr-2" />
                  Copy
                </Button>
                <Button variant="outline">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src={wmtAsset6}
                alt="Referral"
                className="h-32 object-contain"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-wmt-orange/10 to-wmt-purple/10">
                  <stat.icon className="h-5 w-5 text-wmt-orange" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* How it works */}
      <Card>
        <CardHeader>
          <CardTitle>How it works</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                step: "1",
                title: "Share your link",
                description:
                  "Share your unique referral link with friends and colleagues",
              },
              {
                step: "2",
                title: "They sign up",
                description:
                  "When they sign up using your link, they get $10 free credits",
              },
              {
                step: "3",
                title: "You earn",
                description:
                  "Earn 20% of their payments for the first 12 months",
              },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="h-12 w-12 rounded-full gradient-bg mx-auto flex items-center justify-center text-white font-bold text-lg mb-4">
                  {item.step}
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
