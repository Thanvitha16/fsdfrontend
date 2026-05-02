import { useMemo, useState } from "react";
import { notifications } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Bell, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function NotificationsPage() {
  const [items, setItems] = useState(notifications);
  const unreadCount = useMemo(() => items.filter((item) => !item.read).length, [items]);

  const handleMarkAllRead = () => {
    if (unreadCount === 0) {
      toast.info("No unread notifications");
      return;
    }

    setItems((current) => current.map((item) => ({ ...item, read: true })));
    toast.success(`Marked ${unreadCount} notification${unreadCount > 1 ? "s" : ""} as read`);
  };

  const handleMarkRead = (id: string) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, read: true } : item));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold">Notifications</h1>
          <p className="text-muted-foreground text-sm">Stay updated on your placement journey</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleMarkAllRead}>
          <Check className="mr-1 h-3 w-3" /> Mark all read
        </Button>
      </div>

      <div className="space-y-3">
        {items.map((n) => (
          <Card key={n.id} className={n.read ? "opacity-60" : "border-primary/20"}>
            <CardContent className="flex items-start gap-3 p-4">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${n.read ? "bg-muted" : "bg-primary/10"}`}>
                <Bell className={`h-4 w-4 ${n.read ? "text-muted-foreground" : "text-primary"}`} />
              </div>
              <div className="flex-1">
                <p className={`text-sm ${n.read ? "text-muted-foreground" : "font-medium"}`}>{n.message}</p>
                <p className="text-xs text-muted-foreground mt-1">{n.createdAt}</p>
              </div>
              {!n.read && (
                <Button size="sm" variant="ghost" className="h-7 px-2 text-xs" onClick={() => handleMarkRead(n.id)}>
                  Mark read
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
