import { useMemo, useState } from "react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { LeadNote } from "@/features/leads"

type NotesSectionCardProps = {
  seedNotes: LeadNote[]
}

export function NotesSectionCard({ seedNotes }: NotesSectionCardProps) {
  const [notes, setNotes] = useState<LeadNote[]>(seedNotes)
  const [draft, setDraft] = useState("")

  const sortedNotes = useMemo(
    () => [...notes].sort((a, b) => b.id.localeCompare(a.id)),
    [notes]
  )

  function handleAddNote() {
    const content = draft.trim()
    if (!content) {
      return
    }

    const newNote: LeadNote = {
      id: `note-${Date.now()}`,
      author: "You",
      at: "Just now",
      content,
    }

    setNotes((current) => [newNote, ...current])
    setDraft("")
  }

  return (
    <Card className="border-slate-200 bg-white shadow-sm">
      <CardHeader>
        <CardTitle>Notes</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-3">
          {sortedNotes.map((note) => (
            <div
              key={note.id}
              className="rounded-lg border border-slate-200 bg-slate-50 p-3"
            >
              <div className="mb-2 flex items-center gap-2">
                <Avatar size="sm">
                  <AvatarFallback>
                    {note.author
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)
                      .toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-slate-900">{note.author}</p>
                  <p className="text-xs text-muted-foreground">{note.at}</p>
                </div>
              </div>
              <p className="text-sm text-slate-700">{note.content}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            rows={3}
            placeholder="Add call outcome, objection, or next-step commitment..."
            className="w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-sky-200"
          />
          <div className="flex justify-end">
            <Button onClick={handleAddNote}>Add Note</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
