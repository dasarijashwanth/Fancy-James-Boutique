"use client";

import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { LogOut, MapPin, Bell, CreditCard, Package, RotateCcw, Sparkles, User } from "lucide-react";
import { useAuthStore } from "@/lib/store/auth-store";
import {
  mockOrders,
  mockAddresses,
  mockPaymentMethods,
  mockNotifications,
} from "@/data/mock-account";
import { formatDate, formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

function AuthGate() {
  const login = useAuthStore((s) => s.login);
  const register = useAuthStore((s) => s.register);
  const [mode, setMode] = useState<"login" | "register">("login");

  function handleLogin(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = (new FormData(e.currentTarget).get("email") as string) ?? "";
    login(email);
    toast.success("Welcome back");
  }

  function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    register({
      firstName: (data.get("firstName") as string) ?? "",
      lastName: (data.get("lastName") as string) ?? "",
      email: (data.get("email") as string) ?? "",
      phone: (data.get("phone") as string) ?? "",
    });
    toast.success("Account created");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="mb-8 flex border-b border-border">
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={cn(
              "font-heading flex-1 border-b-2 pb-3 text-lg transition-luxury",
              mode === m ? "border-luxury-black text-foreground" : "border-transparent text-muted-foreground"
            )}
          >
            {m === "login" ? "Sign In" : "Create Account"}
          </button>
        ))}
      </div>

      {mode === "login" ? (
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <Input name="email" type="email" required placeholder="Email address" className="h-11 rounded-none" />
          <Input name="password" type="password" required placeholder="Password" className="h-11 rounded-none" />
          <Button type="submit" className="font-button h-12 rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90">
            Sign In
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            <Link href="#" className="underline hover:text-gold">Forgot your password?</Link>
          </p>
        </form>
      ) : (
        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-4">
            <Input name="firstName" required placeholder="First name" className="h-11 rounded-none" />
            <Input name="lastName" required placeholder="Last name" className="h-11 rounded-none" />
          </div>
          <Input name="email" type="email" required placeholder="Email address" className="h-11 rounded-none" />
          <Input name="phone" type="tel" placeholder="Phone number" className="h-11 rounded-none" />
          <Input name="password" type="password" required placeholder="Password" className="h-11 rounded-none" />
          <Button type="submit" className="font-button h-12 rounded-none bg-luxury-black text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90">
            Create Account
          </Button>
        </form>
      )}
    </div>
  );
}

function Dashboard() {
  const profile = useAuthStore((s) => s.profile);
  const logout = useAuthStore((s) => s.logout);
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab") ?? "orders";

  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-10">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl">
            Welcome, {profile.firstName || "Valued Client"}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{profile.email}</p>
        </div>
        <Button
          variant="outline"
          onClick={() => {
            logout();
            toast("Signed out");
          }}
          className="font-button rounded-none border-luxury-black text-xs uppercase tracking-luxury hover:bg-luxury-black hover:text-ivory"
        >
          <LogOut className="size-3.5" /> Sign Out
        </Button>
      </div>

      <Tabs defaultValue={initialTab} orientation="vertical" className="lg:!flex-row">
        <TabsList
          variant="line"
          className="!h-fit w-full shrink-0 !flex-row flex-wrap gap-1 lg:w-56 lg:!flex-col lg:items-stretch"
        >
          {[
            { value: "orders", label: "Order History", icon: Package },
            { value: "profile", label: "Profile", icon: User },
            { value: "addresses", label: "Addresses", icon: MapPin },
            { value: "payment", label: "Payment Methods", icon: CreditCard },
            { value: "returns", label: "Returns", icon: RotateCcw },
            { value: "rewards", label: "Rewards", icon: Sparkles },
            { value: "notifications", label: "Notifications", icon: Bell },
          ].map((item) => (
            <TabsTrigger key={item.value} value={item.value} className="!justify-start gap-2 !py-2.5">
              <item.icon className="size-4" />
              {item.label}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="mt-8 flex-1 lg:mt-0 lg:pl-10">
          <TabsContent value="orders">
            <h2 className="font-heading mb-5 text-xl">Order History</h2>
            <ul className="flex flex-col divide-y divide-border border-y border-border">
              {mockOrders.map((order) => (
                <li key={order.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div>
                    <p className="font-heading text-sm">#{order.id}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(order.date)} &middot; {order.items} items</p>
                  </div>
                  <span
                    className={cn(
                      "font-button rounded-none px-2.5 py-1 text-[10px] uppercase tracking-luxury",
                      order.status === "Delivered" ? "bg-success/15 text-success" : "bg-gold/15 text-gold"
                    )}
                  >
                    {order.status}
                  </span>
                  <span className="text-sm">{formatPrice(order.total)}</span>
                  <button className="text-xs underline underline-offset-2 hover:text-gold">Track Order</button>
                </li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="profile">
            <h2 className="font-heading mb-5 text-xl">Profile</h2>
            <div className="grid max-w-md grid-cols-1 gap-4 sm:grid-cols-2">
              <Input defaultValue={profile.firstName} placeholder="First name" className="h-11 rounded-none" />
              <Input defaultValue={profile.lastName} placeholder="Last name" className="h-11 rounded-none" />
              <Input defaultValue={profile.email} placeholder="Email" className="h-11 rounded-none sm:col-span-2" />
              <Input defaultValue={profile.phone} placeholder="Phone" className="h-11 rounded-none sm:col-span-2" />
            </div>
            <Button className="font-button mt-5 h-11 rounded-none bg-luxury-black px-8 text-xs uppercase tracking-luxury text-ivory hover:bg-luxury-black/90">
              Save Changes
            </Button>
          </TabsContent>

          <TabsContent value="addresses">
            <h2 className="font-heading mb-5 text-xl">Saved Addresses</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {mockAddresses.map((addr) => (
                <div key={addr.id} className="border border-border p-4">
                  <div className="flex items-center justify-between">
                    <p className="font-heading text-sm">{addr.label}</p>
                    {addr.isDefault && (
                      <span className="font-button text-[10px] uppercase tracking-luxury text-gold">Default</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {addr.name}<br />
                    {addr.line1}<br />
                    {addr.city}, {addr.state} {addr.zip}
                  </p>
                </div>
              ))}
            </div>
            <Button variant="outline" className="font-button mt-5 h-11 rounded-none border-luxury-black px-8 text-xs uppercase tracking-luxury hover:bg-luxury-black hover:text-ivory">
              Add New Address
            </Button>
          </TabsContent>

          <TabsContent value="payment">
            <h2 className="font-heading mb-5 text-xl">Saved Payment Methods</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {mockPaymentMethods.map((pm) => (
                <div key={pm.id} className="flex items-center justify-between border border-border p-4">
                  <div>
                    <p className="text-sm">{pm.brand} &bull;&bull;&bull;&bull; {pm.last4}</p>
                    <p className="text-xs text-muted-foreground">Expires {pm.expiry}</p>
                  </div>
                  {pm.isDefault && (
                    <span className="font-button text-[10px] uppercase tracking-luxury text-gold">Default</span>
                  )}
                </div>
              ))}
            </div>
            <Button variant="outline" className="font-button mt-5 h-11 rounded-none border-luxury-black px-8 text-xs uppercase tracking-luxury hover:bg-luxury-black hover:text-ivory">
              Add Payment Method
            </Button>
          </TabsContent>

          <TabsContent value="returns">
            <h2 className="font-heading mb-5 text-xl">Returns</h2>
            <p className="text-sm text-muted-foreground">
              You have no active returns. Eligible orders can be returned within 14 days of
              delivery from your Order History.
            </p>
          </TabsContent>

          <TabsContent value="rewards">
            <h2 className="font-heading mb-5 text-xl">Rewards</h2>
            <div className="border border-dashed border-gold/50 bg-gold/5 p-8 text-center">
              <Sparkles className="mx-auto size-8 text-gold" />
              <p className="font-heading mt-3 text-lg">Fancy James Rewards</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Our loyalty program is launching soon. Earn points on every purchase and unlock
                exclusive perks.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <h2 className="font-heading mb-5 text-xl">Notifications</h2>
            <ul className="flex flex-col divide-y divide-border border-y border-border">
              {mockNotifications.map((n) => (
                <li key={n.id} className="flex items-center justify-between gap-3 py-4">
                  <div className="flex items-center gap-3">
                    {!n.read && <span className="size-2 rounded-full bg-gold" />}
                    <p className="text-sm">{n.title}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{formatDate(n.date)}</span>
                </li>
              ))}
            </ul>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}

export default function AccountPage() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  return (
    <Suspense>
      {isAuthenticated ? <Dashboard /> : <AuthGate />}
    </Suspense>
  );
}
