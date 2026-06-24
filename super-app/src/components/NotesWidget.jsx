import React from 'react'
import { useStore } from '../store/useStore'

export default function NotesWidget() {
  const notes = useStore((s) => s.notes)
  const setNotes = useStore((s) => s.setNotes)

  return (
    <div style={{
      backgroundColor: '#F5C842',
      borderRadius: '20px',
      padding: '24px',
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: '300px',
    }}>
      <h3 style={{ color: 'black', fontWeight: 700, fontSize: '24px', marginBottom: '14px' }}>
        All notes
      </h3>
      <textarea
        style={{
          flex: 1, backgroundColor: 'transparent', color: 'black',
          fontSize: '15px', lineHeight: '1.7', resize: 'none',
          outline: 'none', border: 'none', fontFamily: 'inherit',overflowY: 'auto',
        }}
        placeholder="Write your notes here..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      {notes && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }}>
          <button
            onClick={() => setNotes('')}
            style={{ color: 'rgba(0,0,0,0.4)', fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer' }}
          >Clear</button>
        </div>
      )}
    </div>
  )
}