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
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      articles: {
        Row: {
          body: NonNullable<Json>
          category: string
          created_at: string
          excerpt: string
          id: string
          image_alt: string
          image_url: string
          is_published: boolean
          published_at: string
          read_minutes: number
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: NonNullable<Json>
          category?: string
          created_at?: string
          excerpt?: string
          id?: string
          image_alt?: string
          image_url?: string
          is_published?: boolean
          published_at?: string
          read_minutes?: number
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: NonNullable<Json>
          category?: string
          created_at?: string
          excerpt?: string
          id?: string
          image_alt?: string
          image_url?: string
          is_published?: boolean
          published_at?: string
          read_minutes?: number
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      buildings: {
        Row: {
          address: string
          created_at: string
          customer_id: string
          district_id: string | null
          floors: number | null
          id: string
          manager_name: string
          manager_phone: string
          name: string
          units: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string
          created_at?: string
          customer_id: string
          district_id?: string | null
          floors?: number | null
          id?: string
          manager_name?: string
          manager_phone?: string
          name: string
          units?: number | null
          updated_at?: string
        }
        Update: {
          address?: string
          created_at?: string
          customer_id?: string
          district_id?: string | null
          floors?: number | null
          id?: string
          manager_name?: string
          manager_phone?: string
          name?: string
          units?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "buildings_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "buildings_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          created_at: string
          full_name: string
          id: string
          message: string
          phone: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name: string
          id?: string
          message: string
          phone: string
          subject?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          message?: string
          phone?: string
          subject?: string
        }
        Relationships: []
      }
      contracts: {
        Row: {
          approved_at: string | null
          building_id: string
          created_at: string
          ends_on: string | null
          file_path: string | null
          id: string
          monthly_price_toman: number
          package_id: string
          starts_on: string | null
          status: Database["public"]["Enums"]["contract_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          approved_at?: string | null
          building_id: string
          created_at?: string
          ends_on?: string | null
          file_path?: string | null
          id?: string
          monthly_price_toman: number
          package_id: string
          starts_on?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          building_id?: string
          created_at?: string
          ends_on?: string | null
          file_path?: string | null
          id?: string
          monthly_price_toman?: number
          package_id?: string
          starts_on?: string | null
          status?: Database["public"]["Enums"]["contract_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_building_id_fkey"
            columns: ["building_id"]
            isOneToOne: false
            referencedRelation: "buildings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "packages"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          phone: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          phone?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "customers_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      districts: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          min_contracts: number
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          min_contracts?: number
          name: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          min_contracts?: number
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      packages: {
        Row: {
          created_at: string
          features: string[]
          id: string
          is_active: boolean
          is_featured: boolean
          name: string
          price_note: string
          price_toman: number
          slug: string
          sort_order: number
          tagline: string
          updated_at: string
          visits_per_week: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          features?: string[]
          id?: string
          is_active?: boolean
          is_featured?: boolean
          name: string
          price_note?: string
          price_toman: number
          slug: string
          sort_order?: number
          tagline?: string
          updated_at?: string
          visits_per_week?: number
        }
        Update: {
          created_at?: string
          features?: string[]
          id?: string
          is_active?: boolean
          is_featured?: boolean
          name?: string
          price_note?: string
          price_toman?: number
          slug?: string
          sort_order?: number
          tagline?: string
          updated_at?: string
          visits_per_week?: number
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount_toman: number
          contract_id: string
          created_at: string
          gateway: string
          gateway_ref: string | null
          id: string
          kind: Database["public"]["Enums"]["payment_kind"]
          status: Database["public"]["Enums"]["payment_status"]
          updated_at: string
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          amount_toman: number
          contract_id: string
          created_at?: string
          gateway?: string
          gateway_ref?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["payment_kind"]
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
          verified_at?: string | null
        }
        Update: {
          amount_toman?: number
          contract_id?: string
          created_at?: string
          gateway?: string
          gateway_ref?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["payment_kind"]
          status?: Database["public"]["Enums"]["payment_status"]
          updated_at?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          full_name: string
          id: string
          phone: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          full_name?: string
          id: string
          phone?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      service_requests: {
        Row: {
          address: string
          building_name: string
          created_at: string
          created_by: string | null
          district: string
          district_id: string | null
          floors: number | null
          full_name: string
          id: string
          message: string
          package_slug: string | null
          phone: string
          source: string
          status: string
          units: number | null
        }
        ComputedFields: never
        Insert: {
          address?: string
          building_name?: string
          created_at?: string
          created_by?: string | null
          district?: string
          district_id?: string | null
          floors?: number | null
          full_name: string
          id?: string
          message?: string
          package_slug?: string | null
          phone: string
          source?: string
          status?: string
          units?: number | null
        }
        Update: {
          address?: string
          building_name?: string
          created_at?: string
          created_by?: string | null
          district?: string
          district_id?: string | null
          floors?: number | null
          full_name?: string
          id?: string
          message?: string
          package_slug?: string | null
          phone?: string
          source?: string
          status?: string
          units?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "service_requests_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_requests_district_id_fkey"
            columns: ["district_id"]
            isOneToOne: false
            referencedRelation: "districts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      district_contract_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          confirmed_contracts: number
          district_id: string
          is_ready: boolean
          min_contracts: number
          name: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "customer" | "admin" | "visitor"
      contract_status: "draft" | "pending" | "approved" | "cancelled" | "ended"
      payment_kind: "prepayment" | "installment"
      payment_status: "pending" | "succeeded" | "failed" | "refunded"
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
    Enums: {
      app_role: ["customer", "admin", "visitor"],
      contract_status: ["draft", "pending", "approved", "cancelled", "ended"],
      payment_kind: ["prepayment", "installment"],
      payment_status: ["pending", "succeeded", "failed", "refunded"],
    },
  },
} as const
