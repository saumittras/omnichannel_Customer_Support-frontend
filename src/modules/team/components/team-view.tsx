"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2, UserPlus } from "lucide-react";
import { MOCK_TEAM, type MockTeamMember } from "@/core/data/mock-data";
import { notifyConfirm, notifySuccess, notifyWarning } from "@/core/utils/toast";
import { DataTable, type DataTableColumn } from "@/components/data-table/data-table";
import { FadeIn } from "@/components/motion/motion-primitives";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { inviteMemberSchema, type InviteMemberValues } from "../schemas";

export function TeamView() {
  const [members, setMembers] = useState<MockTeamMember[]>(MOCK_TEAM);
  const [page, setPage] = useState(1);
  const [open, setOpen] = useState(false);
  const limit = 5;

  const form = useForm<InviteMemberValues>({
    resolver: zodResolver(inviteMemberSchema),
    defaultValues: { name: "", email: "", role: "AGENT" },
  });

  const totalPages = Math.max(1, Math.ceil(members.length / limit));
  const paginated = members.slice((page - 1) * limit, page * limit);

  const onSubmit = (values: InviteMemberValues) => {
    const created: MockTeamMember = {
      id: `u-${members.length + 1}`,
      name: values.name,
      email: values.email,
      role: values.role,
      status: "INVITED",
    };
    setMembers((prev) => [created, ...prev]);
    notifySuccess("Invitation Sent", `${values.email} invited as ${values.role}.`);
    form.reset();
    setOpen(false);
  };

  const toggleRole = (member: MockTeamMember) => {
    const nextRole = member.role === "ADMIN" ? "AGENT" : "ADMIN";
    setMembers((prev) =>
      prev.map((m) => (m.id === member.id ? { ...m, role: nextRole } : m))
    );
    notifySuccess("Role Updated", `${member.name} is now ${nextRole}.`);
  };

  const removeMember = (member: MockTeamMember) => {
    notifyConfirm(`Remove ${member.name}?`, {
      description: "They will immediately lose access to this workspace.",
      confirmLabel: "Remove",
      onConfirm: () => {
        setMembers((prev) => prev.filter((m) => m.id !== member.id));
        notifyWarning("Member Removed", `${member.name} removed from team.`);
      },
    });
  };

  const columns: DataTableColumn<MockTeamMember>[] = [
    { key: "name", header: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
    { key: "email", header: "Email", render: (r) => r.email },
    {
      key: "role",
      header: "RBAC Role",
      render: (r) => (
        <Button size="sm" variant="ghost" onClick={() => toggleRole(r)}>
          <Badge variant="outline">{r.role}</Badge>
        </Button>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (r) => (
        <Badge variant={r.status === "ACTIVE" ? "secondary" : "default"}>{r.status}</Badge>
      ),
    },
    {
      key: "remove",
      header: "Actions",
      render: (r) => (
        <Button
          size="icon"
          variant="ghost"
          className="text-destructive hover:text-destructive"
          onClick={() => removeMember(r)}
          aria-label={`Remove ${r.name}`}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      ),
    },
  ];

  return (
    <FadeIn className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Team &amp; RBAC</h1>
          <p className="text-sm text-muted-foreground">
            Manage workspace Business Admins and Support Agents.
          </p>
        </div>
        <Button onClick={() => setOpen(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Invite Member
        </Button>
      </div>

      <DataTable
        columns={columns}
        data={paginated}
        rowKey={(r) => r.id}
        pagination={{ page, limit, total: members.length, totalPages, onPageChange: setPage }}
      />

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite Team Member</DialogTitle>
            <DialogDescription>
              Assign RBAC role: Business Admin or Support Agent.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3" noValidate>
            <div className="space-y-1.5">
              <Label htmlFor="tm-name">Full Name</Label>
              <Input id="tm-name" placeholder="Nadia Rahman" {...form.register("name")} />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tm-email">Work Email</Label>
              <Input id="tm-email" type="email" placeholder="agent@company.com" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="tm-role">Role</Label>
              <select
                id="tm-role"
                {...form.register("role")}
                className="flex h-9 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                <option value="AGENT">Support Agent (Inbox &amp; Takeover)</option>
                <option value="ADMIN">Business Admin (Full Workspace)</option>
              </select>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Send Invite</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </FadeIn>
  );
}
