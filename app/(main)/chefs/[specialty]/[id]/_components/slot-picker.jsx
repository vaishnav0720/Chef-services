"use client";

import { useMemo } from "react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

import { Card, CardContent } from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { Separator } from "@/components/ui/separator";

export function SlotPicker({ days = [], onSelectSlot }) {

const defaultTab = useMemo(() => (days?.[0]?.date ?? "day-0"), [days]);

return (

<div className="space-y-4">

<Tabs defaultValue={defaultTab} className="w-full">

<TabsList className="w-full flex flex-wrap gap-2">

{days.map((day) => (

<TabsTrigger key={day.date} value={day.date} className="px-3 py-2">

{day.displayDate}

</TabsTrigger>

))}

</TabsList>

{days.map((day) => (

<TabsContent key={day.date} value={day.date} className="mt-4">

<Card className="border-emerald-900/20">

<CardContent className="pt-6">

{day.slots?.length ? (

<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

{day.slots.map((slot, idx) => (

<div

key={`${day.date}-${idx}`}

className="flex items-center justify-between rounded-md border border-emerald-900/30 bg-emerald-900/10 p-3"

>

<div className="text-sm text-white">

<div className="font-medium">{slot.formatted}</div>

<div className="text-muted-foreground">{day.displayDate}</div>

</div>

<Button

className="bg-emerald-600 hover:bg-emerald-700"

onClick={() => onSelectSlot?.(slot)}

>

Select

</Button>

</div>

))}

</div>

) : (

<div className="text-center text-muted-foreground py-6">

No available slots for {day.displayDate}

</div>

)}

<Separator className="mt-6 bg-emerald-900/20" />

</CardContent>

</Card>

</TabsContent>

))}

</Tabs>

</div>

);
}
