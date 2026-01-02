"use client"

import { motion } from "motion/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"


export default function AdminSettingsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>

      <Tabs defaultValue="general" className="w-full">
        <TabsList className="grid w-full grid-cols-3 lg:w-[400px]">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="store">Store</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        
        {/* General Tab */}
        <TabsContent value="general" className="mt-6 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Platform Details</CardTitle>
              <CardDescription>Global configuration for your white-label dashboard.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                 <Label htmlFor="site-name">Site Name</Label>
                 <Input id="site-name" defaultValue="MyStore Inc." />
              </div>
              <div className="grid gap-2">
                 <Label htmlFor="support-email">Support Email</Label>
                 <Input id="support-email" defaultValue="support@mystore.com" />
              </div>
              <div className="flex items-center justify-between rounded-lg border p-4">
                 <div className="space-y-0.5">
                    <Label className="text-base">Maintenance Mode</Label>
                    <p className="text-sm text-muted-foreground">Disable user access temporarily.</p>
                 </div>
                 <Switch />
              </div>
            </CardContent>
            <CardFooter className="border-t px-6 py-4">
               <Button>Save Changes</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Store Tab */}
        <TabsContent value="store" className="mt-6">
           <Card>
              <CardHeader>
                 <CardTitle>Store Configuration</CardTitle>
                 <CardDescription>Currency and inventory settings.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="grid grid-cols-2 gap-4">
                    <div className="grid gap-2">
                       <Label>Currency</Label>
                       <Input defaultValue="USD ($)" disabled />
                    </div>
                    <div className="grid gap-2">
                       <Label>Timezone</Label>
                       <Input defaultValue="UTC-5 (EST)" />
                    </div>
                 </div>
                 <div className="grid gap-2">
                    <Label>Order Prefix</Label>
                    <Input defaultValue="ORD-" placeholder="e.g. ORD-" />
                 </div>
              </CardContent>
              <CardFooter className="border-t px-6 py-4">
                 <Button>Update Store</Button>
              </CardFooter>
           </Card>
        </TabsContent>
        
        {/* Security Tab */}
        <TabsContent value="security" className="mt-6">
           <Card>
              <CardHeader>
                 <CardTitle>Security & Access</CardTitle>
                 <CardDescription>Manage API keys and admin access.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <div className="grid gap-2">
                    <Label>Admin API Key</Label>
                    <div className="flex gap-2">
                       <Input value="sk_live_51Mz..." readOnly className="font-mono bg-muted" />
                       <Button variant="outline">Copy</Button>
                    </div>
                 </div>
                 <div className="flex items-center justify-between rounded-lg border p-4">
                     <div className="space-y-0.5">
                        <Label className="text-base">2FA Requirement</Label>
                        <p className="text-sm text-muted-foreground">Enforce two-factor auth for all admins.</p>
                     </div>
                     <Switch defaultChecked />
                 </div>
              </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </motion.div>
  )
}