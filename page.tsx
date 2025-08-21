import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import WithdrawalRequests from "@/components/dashboard/withdrawal-requests"
import WithdrawalForm from "@/components/dashboard/withdrawal-form"

export default async function WithdrawalsPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()
  if (error || !data?.user) {
    redirect("/auth/login")
  }

  // Get user profile
  const { data: profile } = await supabase.from("profiles").select("*").eq("id", data.user.id).single()

  // Get withdrawal requests
  const { data: withdrawals } = await supabase
    .from("withdrawal_requests")
    .select("*")
    .eq("user_id", data.user.id)
    .order("created_at", { ascending: false })

  // Get admin settings
  const { data: settings } = await supabase.from("admin_settings").select("*")

  const minWithdrawalAmount = settings?.find((s) => s.key === "minimum_withdrawal_amount")?.value || 50
  const maxDailyWithdrawal = settings?.find((s) => s.key === "max_daily_withdrawal_amount")?.value || 10000

  return (
    <DashboardLayout user={data.user} profile={profile}>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-mono">Withdrawals</h1>
          <p className="text-muted-foreground">Request withdrawals and track your withdrawal history</p>
        </div>

        <WithdrawalForm
          profile={profile}
          minAmount={Number.parseFloat(minWithdrawalAmount)}
          maxAmount={Number.parseFloat(maxDailyWithdrawal)}
        />
        <WithdrawalRequests withdrawals={withdrawals || []} />
      </div>
    </DashboardLayout>
  )
}
