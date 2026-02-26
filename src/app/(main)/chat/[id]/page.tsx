import { createClient } from '@/lib/supabase/server'
import { ChatInterface } from '@/components/chat/ChatInterface'
import { redirect } from 'next/navigation'

export const revalidate = 0

export default async function ChatRoomPage({
    params
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login')
    }

    // Fetch conversation to verify participation and get other user info
    const { data: conversation, error } = await supabase
        .from('conversations')
        .select(`
      id,
      user1:user1_id (id, username, nickname),
      user2:user2_id (id, username, nickname)
    `)
        .eq('id', id)
        .single()

    if (error || !conversation) {
        redirect('/chat') // Invalid chat or error
    }

    // Verify user is part of conversation
    const user1 = conversation.user1 as any;
    const user2 = conversation.user2 as any;
    if (user1.id !== user.id && user2.id !== user.id) {
        redirect('/chat') // Unauthorized
    }

    const isUser1 = (conversation.user1 as any).id === user.id
    const otherUser = isUser1 ? (conversation.user2 as any) : (conversation.user1 as any)

    return (
        <div className="max-w-4xl mx-auto">
            <ChatInterface
                conversationId={conversation.id}
                currentUserId={user.id}
                otherUser={otherUser}
            />
        </div>
    )
}
