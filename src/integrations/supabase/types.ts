export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_device_links: {
        Row: {
          admin_id: string
          created_at: string
          created_by_device: string
          expires_at: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          created_at?: string
          created_by_device: string
          expires_at?: string
          token: string
          used_at?: string | null
        }
        Update: {
          admin_id?: string
          created_at?: string
          created_by_device?: string
          expires_at?: string
          token?: string
          used_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_device_links_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admins"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_devices: {
        Row: {
          admin_id: string
          claimed_at: string
          device_id: string
          ip: string | null
          last_seen_at: string
          user_agent: string | null
          webauthn_verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          claimed_at?: string
          device_id: string
          ip?: string | null
          last_seen_at?: string
          user_agent?: string | null
          webauthn_verified_at?: string | null
        }
        Update: {
          admin_id?: string
          claimed_at?: string
          device_id?: string
          ip?: string | null
          last_seen_at?: string
          user_agent?: string | null
          webauthn_verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_devices_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admins"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_invites: {
        Row: {
          created_at: string
          created_by: string
          email: string
          expires_at: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          email: string
          expires_at?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          email?: string
          expires_at?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      admin_passkeys: {
        Row: {
          aaguid: string | null
          admin_id: string
          backed_up: boolean
          counter: number
          created_at: string
          credential_id: string
          device_type: string | null
          id: string
          last_used_at: string | null
          nickname: string | null
          public_key: string
          transports: string[]
        }
        ComputedFields: never
        Insert: {
          aaguid?: string | null
          admin_id: string
          backed_up?: boolean
          counter?: number
          created_at?: string
          credential_id: string
          device_type?: string | null
          id?: string
          last_used_at?: string | null
          nickname?: string | null
          public_key: string
          transports?: string[]
        }
        Update: {
          aaguid?: string | null
          admin_id?: string
          backed_up?: boolean
          counter?: number
          created_at?: string
          credential_id?: string
          device_type?: string | null
          id?: string
          last_used_at?: string | null
          nickname?: string | null
          public_key?: string
          transports?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "admin_passkeys_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admins"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_webauthn_challenges: {
        Row: {
          admin_id: string | null
          challenge: string
          consumed_at: string | null
          created_at: string
          device_id: string | null
          expires_at: string
          id: string
          purpose: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          challenge: string
          consumed_at?: string | null
          created_at?: string
          device_id?: string | null
          expires_at: string
          id?: string
          purpose: string
          user_id?: string | null
        }
        Update: {
          admin_id?: string | null
          challenge?: string
          consumed_at?: string | null
          created_at?: string
          device_id?: string | null
          expires_at?: string
          id?: string
          purpose?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_webauthn_challenges_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admins"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_webauthn_verifications: {
        Row: {
          admin_id: string
          consumed_at: string | null
          created_at: string
          device_id: string
          expires_at: string
          id: string
          ip: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          consumed_at?: string | null
          created_at?: string
          device_id: string
          expires_at: string
          id?: string
          ip?: string | null
          user_agent?: string | null
        }
        Update: {
          admin_id?: string
          consumed_at?: string | null
          created_at?: string
          device_id?: string
          expires_at?: string
          id?: string
          ip?: string | null
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "admin_webauthn_verifications_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admins"
            referencedColumns: ["id"]
          },
        ]
      }
      admins: {
        Row: {
          created_at: string
          email: string
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          role: string
          user_id: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_messages: {
        Row: {
          action: string
          content: string
          created_at: string
          id: string
          result: Json | null
          role: string
          session_id: string
          used_history: boolean
        }
        ComputedFields: never
        Insert: {
          action?: string
          content: string
          created_at?: string
          id?: string
          result?: Json | null
          role: string
          session_id: string
          used_history?: boolean
        }
        Update: {
          action?: string
          content?: string
          created_at?: string
          id?: string
          result?: Json | null
          role?: string
          session_id?: string
          used_history?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "ai_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "ai_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_sessions: {
        Row: {
          admin_id: string | null
          created_at: string
          id: string
          note_ids: string[]
          owner_key: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_id?: string | null
          created_at?: string
          id?: string
          note_ids?: string[]
          owner_key?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          admin_id?: string | null
          created_at?: string
          id?: string
          note_ids?: string[]
          owner_key?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_sessions_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admins"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_usage: {
        Row: {
          admin_id: string
          count: number
          day: string
        }
        ComputedFields: never
        Insert: {
          admin_id: string
          count?: number
          day?: string
        }
        Update: {
          admin_id?: string
          count?: number
          day?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_usage_admin_id_fkey"
            columns: ["admin_id"]
            isOneToOne: false
            referencedRelation: "admins"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_user_usage: {
        Row: {
          day: string
          images: number
          messages: number
          owner_key: string
        }
        ComputedFields: never
        Insert: {
          day: string
          images?: number
          messages?: number
          owner_key: string
        }
        Update: {
          day?: string
          images?: number
          messages?: number
          owner_key?: string
        }
        Relationships: []
      }
      classic_devices: {
        Row: {
          bound_at: string
          label: string | null
          last_seen_at: string
          owner_key: string
          user_hash: string
        }
        ComputedFields: never
        Insert: {
          bound_at?: string
          label?: string | null
          last_seen_at?: string
          owner_key: string
          user_hash: string
        }
        Update: {
          bound_at?: string
          label?: string | null
          last_seen_at?: string
          owner_key?: string
          user_hash?: string
        }
        Relationships: []
      }
      classic_payments: {
        Row: {
          amount: number
          created_at: string
          currency: string
          days: number
          reference: string
          user_hash: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          currency: string
          days?: number
          reference: string
          user_hash: string
        }
        Update: {
          amount?: number
          created_at?: string
          currency?: string
          days?: number
          reference?: string
          user_hash?: string
        }
        Relationships: []
      }
      classic_subscriptions: {
        Row: {
          created_at: string
          expires_at: string
          updated_at: string
          user_hash: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          updated_at?: string
          user_hash: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          updated_at?: string
          user_hash?: string
        }
        Relationships: []
      }
      cloud_backups: {
        Row: {
          ciphertext: string
          client_updated_at: string
          created_at: string
          id: string
          nonce: string
          note_id: string
          updated_at: string
          user_hash: string
        }
        ComputedFields: never
        Insert: {
          ciphertext: string
          client_updated_at: string
          created_at?: string
          id?: string
          nonce: string
          note_id: string
          updated_at?: string
          user_hash: string
        }
        Update: {
          ciphertext?: string
          client_updated_at?: string
          created_at?: string
          id?: string
          nonce?: string
          note_id?: string
          updated_at?: string
          user_hash?: string
        }
        Relationships: []
      }
      coffee_supports: {
        Row: {
          amount: number | null
          checkout_id: string
          created_at: string
          currency: string | null
          customer_email: string | null
          id: string
          product_id: string | null
          product_name: string | null
          status: string
          tier: string | null
          user_hash: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          checkout_id: string
          created_at?: string
          currency?: string | null
          customer_email?: string | null
          id?: string
          product_id?: string | null
          product_name?: string | null
          status: string
          tier?: string | null
          user_hash?: string | null
        }
        Update: {
          amount?: number | null
          checkout_id?: string
          created_at?: string
          currency?: string | null
          customer_email?: string | null
          id?: string
          product_id?: string | null
          product_name?: string | null
          status?: string
          tier?: string | null
          user_hash?: string | null
        }
        Relationships: []
      }
      faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          published: boolean
          question: string
          sort_order: number
          source_ticket_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          created_at?: string
          id?: string
          published?: boolean
          question: string
          sort_order?: number
          source_ticket_id?: string | null
          updated_at?: string
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          published?: boolean
          question?: string
          sort_order?: number
          source_ticket_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          bucket: string
          count: number
          subject: string
          updated_at: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          bucket: string
          count?: number
          subject: string
          updated_at?: string
          window_start?: string
        }
        Update: {
          bucket?: string
          count?: number
          subject?: string
          updated_at?: string
          window_start?: string
        }
        Relationships: []
      }
      ticket_messages: {
        Row: {
          body: string
          created_at: string
          id: string
          sender: string
          ticket_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          sender: string
          ticket_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          sender?: string
          ticket_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ticket_messages_ticket_id_fkey"
            columns: ["ticket_id"]
            isOneToOne: false
            referencedRelation: "tickets"
            referencedColumns: ["id"]
          },
        ]
      }
      tickets: {
        Row: {
          access_token: string
          contact_email: string | null
          created_at: string
          id: string
          reason: string
          status: string
          subject: string
          ticket_number: string
          updated_at: string
          user_hash: string | null
        }
        ComputedFields: never
        Insert: {
          access_token: string
          contact_email?: string | null
          created_at?: string
          id?: string
          reason: string
          status?: string
          subject: string
          ticket_number: string
          updated_at?: string
          user_hash?: string | null
        }
        Update: {
          access_token?: string
          contact_email?: string | null
          created_at?: string
          id?: string
          reason?: string
          status?: string
          subject?: string
          ticket_number?: string
          updated_at?: string
          user_hash?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      apply_classic_payment: {
        Args: {
          _amount: number
          _currency: string
          _days: number
          _reference: string
          _user_hash: string
        }
        Returns: string
      }
      bump_ai_usage: {
        Args: { _admin_id: string; _limit: number }
        Returns: boolean
      }
      bump_ai_user_usage: {
        Args: {
          _images: number
          _img_limit: number
          _msg_limit: number
          _owner_key: string
        }
        Returns: string
      }
      bump_rate_limit: {
        Args: { _bucket: string; _limit: number; _subject: string }
        Returns: boolean
      }
      get_supporter_tier: { Args: { _user_hash: string }; Returns: string }
      is_admin: { Args: { _uid: string }; Returns: boolean }
      is_master_admin: { Args: { _uid: string }; Returns: boolean }
      refund_ai_user_usage: {
        Args: { _images: number; _owner_key: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
