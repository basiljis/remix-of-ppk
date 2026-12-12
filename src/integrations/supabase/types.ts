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
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      access_requests: {
        Row: {
          admin_notes: string | null
          created_at: string
          email: string
          full_name: string
          id: string
          organization_id: string | null
          phone: string
          position_id: string
          region_id: string
          requested_at: string
          reviewed_at: string | null
          reviewed_by: string | null
          role: Database["public"]["Enums"]["app_role"]
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          email: string
          full_name: string
          id?: string
          organization_id?: string | null
          phone: string
          position_id: string
          region_id: string
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          organization_id?: string | null
          phone?: string
          position_id?: string
          region_id?: string
          requested_at?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "access_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "access_requests_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      api_logs: {
        Row: {
          action_type: string
          created_at: string
          endpoint: string | null
          error_message: string | null
          execution_time_ms: number | null
          id: string
          request_data: Json | null
          response_data: Json | null
          status_code: number | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string
          endpoint?: string | null
          error_message?: string | null
          execution_time_ms?: number | null
          id?: string
          request_data?: Json | null
          response_data?: Json | null
          status_code?: number | null
        }
        Update: {
          action_type?: string
          created_at?: string
          endpoint?: string | null
          error_message?: string | null
          execution_time_ms?: number | null
          id?: string
          request_data?: Json | null
          response_data?: Json | null
          status_code?: number | null
        }
        Relationships: []
      }
      api_sessions: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          service_name: string
          token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expires_at: string
          id?: string
          service_name?: string
          token: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          service_name?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      blog_comment_likes: {
        Row: {
          comment_id: string
          created_at: string
          id: string
          user_id: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          comment_id: string
          created_at?: string
          id?: string
          user_id?: string | null
          visitor_id: string
        }
        Update: {
          comment_id?: string
          created_at?: string
          id?: string
          user_id?: string | null
          visitor_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "blog_comment_likes_comment_id_fkey"
            columns: ["comment_id"]
            isOneToOne: false
            referencedRelation: "blog_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_comments: {
        Row: {
          author_email: string | null
          author_name: string
          content: string
          created_at: string
          id: string
          ip_address: string | null
          is_author_reply: boolean
          parent_id: string | null
          post_id: string
          status: Database["public"]["Enums"]["blog_comment_status"]
          updated_at: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          author_email?: string | null
          author_name: string
          content: string
          created_at?: string
          id?: string
          ip_address?: string | null
          is_author_reply?: boolean
          parent_id?: string | null
          post_id: string
          status?: Database["public"]["Enums"]["blog_comment_status"]
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          author_email?: string | null
          author_name?: string
          content?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          is_author_reply?: boolean
          parent_id?: string | null
          post_id?: string
          status?: Database["public"]["Enums"]["blog_comment_status"]
          updated_at?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "blog_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "blog_comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_link_clicks: {
        Row: {
          created_at: string
          id: string
          link_type: string
          post_slug: string
          referrer: string | null
          source: string | null
          url: string
          visitor_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          link_type?: string
          post_slug: string
          referrer?: string | null
          source?: string | null
          url: string
          visitor_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          link_type?: string
          post_slug?: string
          referrer?: string | null
          source?: string | null
          url?: string
          visitor_id?: string | null
        }
        Relationships: []
      }
      blog_post_likes: {
        Row: {
          created_at: string
          id: string
          owner_token_hash: string | null
          post_slug: string
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          owner_token_hash?: string | null
          post_slug: string
          visitor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          owner_token_hash?: string | null
          post_slug?: string
          visitor_id?: string
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          author: string
          category: Database["public"]["Enums"]["blog_category"]
          content: string
          content_en: string | null
          cover_url: string | null
          created_at: string
          excerpt: string
          excerpt_en: string | null
          id: string
          keywords: string[]
          og_image: string | null
          og_image_en: string | null
          published: boolean
          published_at: string
          reading_minutes: number
          seo_description: string | null
          seo_description_en: string | null
          seo_title: string | null
          seo_title_en: string | null
          slug: string
          title: string
          title_en: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author?: string
          category?: Database["public"]["Enums"]["blog_category"]
          content?: string
          content_en?: string | null
          cover_url?: string | null
          created_at?: string
          excerpt?: string
          excerpt_en?: string | null
          id?: string
          keywords?: string[]
          og_image?: string | null
          og_image_en?: string | null
          published?: boolean
          published_at?: string
          reading_minutes?: number
          seo_description?: string | null
          seo_description_en?: string | null
          seo_title?: string | null
          seo_title_en?: string | null
          slug: string
          title: string
          title_en?: string | null
          updated_at?: string
        }
        Update: {
          author?: string
          category?: Database["public"]["Enums"]["blog_category"]
          content?: string
          content_en?: string | null
          cover_url?: string | null
          created_at?: string
          excerpt?: string
          excerpt_en?: string | null
          id?: string
          keywords?: string[]
          og_image?: string | null
          og_image_en?: string | null
          published?: boolean
          published_at?: string
          reading_minutes?: number
          seo_description?: string | null
          seo_description_en?: string | null
          seo_title?: string | null
          seo_title_en?: string | null
          slug?: string
          title?: string
          title_en?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      blog_views: {
        Row: {
          created_at: string
          id: string
          path: string | null
          post_slug: string
          referrer: string | null
          source: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          path?: string | null
          post_slug: string
          referrer?: string | null
          source?: string | null
          visitor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          path?: string | null
          post_slug?: string
          referrer?: string | null
          source?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      change_history: {
        Row: {
          action: string
          changed_at: string
          changed_by: string | null
          changes_summary: string | null
          created_at: string
          id: string
          new_data: Json | null
          old_data: Json | null
          record_id: string
          table_name: string
        }
        ComputedFields: never
        Insert: {
          action: string
          changed_at?: string
          changed_by?: string | null
          changes_summary?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id: string
          table_name: string
        }
        Update: {
          action?: string
          changed_at?: string
          changed_by?: string | null
          changes_summary?: string | null
          created_at?: string
          id?: string
          new_data?: Json | null
          old_data?: Json | null
          record_id?: string
          table_name?: string
        }
        Relationships: []
      }
      checklist: {
        Row: {
          created_at: string
          id: string
          level: string
          name: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          level: string
          name: string
          type: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          level?: string
          name?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      checklist_item: {
        Row: {
          checklist_id: string
          created_at: string
          id: string
          is_required: boolean
          order_index: number
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checklist_id: string
          created_at?: string
          id?: string
          is_required?: boolean
          order_index?: number
          text: string
          updated_at?: string
        }
        Update: {
          checklist_id?: string
          created_at?: string
          id?: string
          is_required?: boolean
          order_index?: number
          text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "checklist_item_checklist_id_fkey"
            columns: ["checklist_id"]
            isOneToOne: false
            referencedRelation: "checklist"
            referencedColumns: ["id"]
          },
        ]
      }
      child_credentials: {
        Row: {
          created_at: string | null
          id: string
          is_active: boolean | null
          last_login_at: string | null
          login: string
          parent_child_id: string
          password_hash: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_login_at?: string | null
          login: string
          parent_child_id: string
          password_hash: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          is_active?: boolean | null
          last_login_at?: string | null
          login?: string
          parent_child_id?: string
          password_hash?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "child_credentials_parent_child_id_fkey"
            columns: ["parent_child_id"]
            isOneToOne: true
            referencedRelation: "parent_children"
            referencedColumns: ["id"]
          },
        ]
      }
      child_development_tests: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      child_task_progress: {
        Row: {
          answer: Json | null
          block_id: string
          child_id: string
          completed_at: string | null
          created_at: string | null
          id: string
          interaction_time_seconds: number | null
          score: number | null
          started_at: string | null
          status: string | null
          task_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          answer?: Json | null
          block_id: string
          child_id: string
          completed_at?: string | null
          created_at?: string | null
          id?: string
          interaction_time_seconds?: number | null
          score?: number | null
          started_at?: string | null
          status?: string | null
          task_id?: string | null
          updated_at?: string | null
        }
        Update: {
          answer?: Json | null
          block_id?: string
          child_id?: string
          completed_at?: string | null
          created_at?: string | null
          id?: string
          interaction_time_seconds?: number | null
          score?: number | null
          started_at?: string | null
          status?: string | null
          task_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "child_task_progress_block_id_fkey"
            columns: ["block_id"]
            isOneToOne: false
            referencedRelation: "development_task_blocks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "child_task_progress_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "parent_children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "child_task_progress_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "development_block_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      children: {
        Row: {
          birth_date: string | null
          child_unique_id: string | null
          created_at: string
          education_level: string | null
          full_name: string
          gender: string | null
          id: string
          is_active: boolean
          linked_parent_child_id: string | null
          notes: string | null
          organization_id: string | null
          parent_email: string | null
          parent_name: string | null
          parent_phone: string | null
          updated_at: string
          verification_code: string | null
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          child_unique_id?: string | null
          created_at?: string
          education_level?: string | null
          full_name: string
          gender?: string | null
          id?: string
          is_active?: boolean
          linked_parent_child_id?: string | null
          notes?: string | null
          organization_id?: string | null
          parent_email?: string | null
          parent_name?: string | null
          parent_phone?: string | null
          updated_at?: string
          verification_code?: string | null
        }
        Update: {
          birth_date?: string | null
          child_unique_id?: string | null
          created_at?: string
          education_level?: string | null
          full_name?: string
          gender?: string | null
          id?: string
          is_active?: boolean
          linked_parent_child_id?: string | null
          notes?: string | null
          organization_id?: string | null
          parent_email?: string | null
          parent_name?: string | null
          parent_phone?: string | null
          updated_at?: string
          verification_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "children_linked_parent_child_id_fkey"
            columns: ["linked_parent_child_id"]
            isOneToOne: false
            referencedRelation: "parent_children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "children_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      commercial_offer_requests: {
        Row: {
          admin_notes: string | null
          comment: string | null
          contact_person: string
          created_at: string
          email: string
          id: string
          inn: string
          organization_name: string
          phone: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          comment?: string | null
          contact_person: string
          created_at?: string
          email: string
          id?: string
          inn: string
          organization_name: string
          phone: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          comment?: string | null
          contact_person?: string
          created_at?: string
          email?: string
          id?: string
          inn?: string
          organization_name?: string
          phone?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      consultation_slots: {
        Row: {
          booked_at: string | null
          booked_by_parent_id: string | null
          booked_for_child_id: string | null
          booking_notes: string | null
          created_at: string
          end_time: string
          id: string
          is_booked: boolean
          organization_id: string
          slot_date: string
          slot_format: string
          specialist_id: string
          start_time: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booked_at?: string | null
          booked_by_parent_id?: string | null
          booked_for_child_id?: string | null
          booking_notes?: string | null
          created_at?: string
          end_time: string
          id?: string
          is_booked?: boolean
          organization_id: string
          slot_date: string
          slot_format?: string
          specialist_id: string
          start_time: string
          updated_at?: string
        }
        Update: {
          booked_at?: string | null
          booked_by_parent_id?: string | null
          booked_for_child_id?: string | null
          booking_notes?: string | null
          created_at?: string
          end_time?: string
          id?: string
          is_booked?: boolean
          organization_id?: string
          slot_date?: string
          slot_format?: string
          specialist_id?: string
          start_time?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "consultation_slots_booked_for_child_id_fkey"
            columns: ["booked_for_child_id"]
            isOneToOne: false
            referencedRelation: "parent_children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "consultation_slots_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_requests: {
        Row: {
          created_at: string
          email: string
          full_name: string
          id: string
          message: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name: string
          id?: string
          message: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string
          id?: string
          message?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      development_age_groups: {
        Row: {
          created_at: string
          id: string
          label: string
          max_months: number
          min_months: number
          sort_order: number
          test_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          label: string
          max_months: number
          min_months: number
          sort_order?: number
          test_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          label?: string
          max_months?: number
          min_months?: number
          sort_order?: number
          test_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_age_groups_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "child_development_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      development_block_tasks: {
        Row: {
          block_id: string
          content: Json | null
          correct_answer: Json | null
          created_at: string | null
          id: string
          image_url: string | null
          instruction: string
          is_active: boolean | null
          points: number | null
          sort_order: number | null
          task_type: string
          title: string
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          block_id: string
          content?: Json | null
          correct_answer?: Json | null
          created_at?: string | null
          id?: string
          image_url?: string | null
          instruction: string
          is_active?: boolean | null
          points?: number | null
          sort_order?: number | null
          task_type: string
          title: string
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          block_id?: string
          content?: Json | null
          correct_answer?: Json | null
          created_at?: string | null
          id?: string
          image_url?: string | null
          instruction?: string
          is_active?: boolean | null
          points?: number | null
          sort_order?: number | null
          task_type?: string
          title?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_block_tasks_block_id_fkey"
            columns: ["block_id"]
            isOneToOne: false
            referencedRelation: "development_task_blocks"
            referencedColumns: ["id"]
          },
        ]
      }
      development_materials: {
        Row: {
          age_max_months: number | null
          age_min_months: number | null
          content: string | null
          created_at: string | null
          created_by: string | null
          description: string | null
          difficulty_level: string | null
          duration_minutes: number | null
          exercise_steps: Json | null
          id: string
          image_url: string | null
          is_active: boolean | null
          material_type: string
          pdf_url: string | null
          sort_order: number | null
          specialist_type: string | null
          sphere_slug: string
          title: string
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          age_max_months?: number | null
          age_min_months?: number | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: string | null
          duration_minutes?: number | null
          exercise_steps?: Json | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          material_type: string
          pdf_url?: string | null
          sort_order?: number | null
          specialist_type?: string | null
          sphere_slug: string
          title: string
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          age_max_months?: number | null
          age_min_months?: number | null
          content?: string | null
          created_at?: string | null
          created_by?: string | null
          description?: string | null
          difficulty_level?: string | null
          duration_minutes?: number | null
          exercise_steps?: Json | null
          id?: string
          image_url?: string | null
          is_active?: boolean | null
          material_type?: string
          pdf_url?: string | null
          sort_order?: number | null
          specialist_type?: string | null
          sphere_slug?: string
          title?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      development_spheres: {
        Row: {
          color: string | null
          created_at: string
          icon: string | null
          id: string
          name: string
          slug: string
          sort_order: number
          test_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          name: string
          slug: string
          sort_order?: number
          test_id: string
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          icon?: string | null
          id?: string
          name?: string
          slug?: string
          sort_order?: number
          test_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_spheres_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "child_development_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      development_task_blocks: {
        Row: {
          age_max_months: number | null
          age_min_months: number | null
          created_at: string | null
          description: string | null
          estimated_duration_minutes: number | null
          id: string
          is_active: boolean | null
          sort_order: number | null
          sphere_slug: string
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          age_max_months?: number | null
          age_min_months?: number | null
          created_at?: string | null
          description?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          sort_order?: number | null
          sphere_slug: string
          title: string
          updated_at?: string | null
        }
        Update: {
          age_max_months?: number | null
          age_min_months?: number | null
          created_at?: string | null
          description?: string | null
          estimated_duration_minutes?: number | null
          id?: string
          is_active?: boolean | null
          sort_order?: number | null
          sphere_slug?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      development_tasks: {
        Row: {
          age_group_id: string
          age_range_hint: string | null
          allows_media_upload: boolean
          created_at: string
          id: string
          sort_order: number
          sphere_id: string
          task_text: string
          updated_at: string
          video_demo_title: string | null
          video_demo_url: string | null
        }
        ComputedFields: never
        Insert: {
          age_group_id: string
          age_range_hint?: string | null
          allows_media_upload?: boolean
          created_at?: string
          id?: string
          sort_order?: number
          sphere_id: string
          task_text: string
          updated_at?: string
          video_demo_title?: string | null
          video_demo_url?: string | null
        }
        Update: {
          age_group_id?: string
          age_range_hint?: string | null
          allows_media_upload?: boolean
          created_at?: string
          id?: string
          sort_order?: number
          sphere_id?: string
          task_text?: string
          updated_at?: string
          video_demo_title?: string | null
          video_demo_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "development_tasks_age_group_id_fkey"
            columns: ["age_group_id"]
            isOneToOne: false
            referencedRelation: "development_age_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_tasks_sphere_id_fkey"
            columns: ["sphere_id"]
            isOneToOne: false
            referencedRelation: "development_spheres"
            referencedColumns: ["id"]
          },
        ]
      }
      development_test_media: {
        Row: {
          created_at: string
          file_size: number | null
          id: string
          media_type: string
          original_name: string | null
          result_id: string
          storage_path: string
          task_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_size?: number | null
          id?: string
          media_type: string
          original_name?: string | null
          result_id: string
          storage_path: string
          task_id: string
        }
        Update: {
          created_at?: string
          file_size?: number | null
          id?: string
          media_type?: string
          original_name?: string | null
          result_id?: string
          storage_path?: string
          task_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_test_media_result_id_fkey"
            columns: ["result_id"]
            isOneToOne: false
            referencedRelation: "development_test_results"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_test_media_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "development_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      development_test_results: {
        Row: {
          age_group_id: string
          answers: NonNullable<Json>
          child_age_months: number
          child_id: string
          completed_at: string | null
          consent_given: boolean
          created_at: string
          id: string
          is_completed: boolean
          next_test_date: string | null
          overall_risk_level: string
          parent_user_id: string
          recommendations: Json | null
          sphere_scores: NonNullable<Json>
          started_at: string
          test_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age_group_id: string
          answers?: NonNullable<Json>
          child_age_months: number
          child_id: string
          completed_at?: string | null
          consent_given?: boolean
          created_at?: string
          id?: string
          is_completed?: boolean
          next_test_date?: string | null
          overall_risk_level?: string
          parent_user_id: string
          recommendations?: Json | null
          sphere_scores?: NonNullable<Json>
          started_at?: string
          test_id: string
          updated_at?: string
        }
        Update: {
          age_group_id?: string
          answers?: NonNullable<Json>
          child_age_months?: number
          child_id?: string
          completed_at?: string | null
          consent_given?: boolean
          created_at?: string
          id?: string
          is_completed?: boolean
          next_test_date?: string | null
          overall_risk_level?: string
          parent_user_id?: string
          recommendations?: Json | null
          sphere_scores?: NonNullable<Json>
          started_at?: string
          test_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "development_test_results_age_group_id_fkey"
            columns: ["age_group_id"]
            isOneToOne: false
            referencedRelation: "development_age_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_test_results_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "parent_children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "development_test_results_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "child_development_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      email_logs: {
        Row: {
          created_at: string
          email_body: string | null
          email_type: string
          error_message: string | null
          id: string
          metadata: Json | null
          recipient: string
          resend_id: string | null
          status: string
          subject: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email_body?: string | null
          email_type: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient: string
          resend_id?: string | null
          status: string
          subject: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email_body?: string | null
          email_type?: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient?: string
          resend_id?: string | null
          status?: string
          subject?: string
          updated_at?: string
        }
        Relationships: []
      }
      employee_permissions: {
        Row: {
          created_at: string
          granted_by: string | null
          id: string
          org_edit: boolean
          org_view: boolean
          organization_id: string
          ppk_create: boolean
          ppk_edit: boolean
          ppk_view: boolean
          schedule_organization: boolean
          schedule_personal: boolean
          statistics_view: boolean
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          granted_by?: string | null
          id?: string
          org_edit?: boolean
          org_view?: boolean
          organization_id: string
          ppk_create?: boolean
          ppk_edit?: boolean
          ppk_view?: boolean
          schedule_organization?: boolean
          schedule_personal?: boolean
          statistics_view?: boolean
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          granted_by?: string | null
          id?: string
          org_edit?: boolean
          org_view?: boolean
          organization_id?: string
          ppk_create?: boolean
          ppk_edit?: boolean
          ppk_view?: boolean
          schedule_organization?: boolean
          schedule_personal?: boolean
          statistics_view?: boolean
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "employee_permissions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      error_logs: {
        Row: {
          browser_info: Json | null
          component_name: string | null
          created_at: string | null
          error_message: string
          error_stack: string | null
          error_type: string
          id: string
          metadata: Json | null
          resolved: boolean | null
          resolved_at: string | null
          resolved_by: string | null
          route: string | null
          severity: string | null
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          browser_info?: Json | null
          component_name?: string | null
          created_at?: string | null
          error_message: string
          error_stack?: string | null
          error_type: string
          id?: string
          metadata?: Json | null
          resolved?: boolean | null
          resolved_at?: string | null
          resolved_by?: string | null
          route?: string | null
          severity?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          browser_info?: Json | null
          component_name?: string | null
          created_at?: string | null
          error_message?: string
          error_stack?: string | null
          error_type?: string
          id?: string
          metadata?: Json | null
          resolved?: boolean | null
          resolved_at?: string | null
          resolved_by?: string | null
          route?: string | null
          severity?: string | null
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      holiday_session_requests: {
        Row: {
          admin_notes: string | null
          created_at: string
          holiday_id: string | null
          id: string
          organization_id: string
          requested_by: string
          requested_date: string
          reviewed_at: string | null
          reviewed_by: string | null
          session_data: NonNullable<Json>
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          created_at?: string
          holiday_id?: string | null
          id?: string
          organization_id: string
          requested_by: string
          requested_date: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_data: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Update: {
          admin_notes?: string | null
          created_at?: string
          holiday_id?: string | null
          id?: string
          organization_id?: string
          requested_by?: string
          requested_date?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          session_data?: NonNullable<Json>
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "holiday_session_requests_holiday_id_fkey"
            columns: ["holiday_id"]
            isOneToOne: false
            referencedRelation: "organization_holidays"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "holiday_session_requests_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      instruction_files: {
        Row: {
          created_at: string
          file_data: string
          file_size: number
          file_type: string
          filename: string
          id: string
          instruction_id: string | null
          original_name: string
          section_id: string
          subsection_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          file_data: string
          file_size: number
          file_type: string
          filename: string
          id?: string
          instruction_id?: string | null
          original_name: string
          section_id: string
          subsection_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          file_data?: string
          file_size?: number
          file_type?: string
          filename?: string
          id?: string
          instruction_id?: string | null
          original_name?: string
          section_id?: string
          subsection_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instruction_files_instruction_id_fkey"
            columns: ["instruction_id"]
            isOneToOne: false
            referencedRelation: "instructions"
            referencedColumns: ["id"]
          },
        ]
      }
      instructions: {
        Row: {
          content: Json | null
          created_at: string
          id: string
          is_active: boolean
          title: string
          type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean
          title: string
          type?: string
          updated_at?: string
        }
        Update: {
          content?: Json | null
          created_at?: string
          id?: string
          is_active?: boolean
          title?: string
          type?: string
          updated_at?: string
        }
        Relationships: []
      }
      lead_magnet_downloads: {
        Row: {
          created_at: string
          email: string
          full_name: string | null
          id: string
          magnet_slug: string
          organization_name: string | null
          position: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          magnet_slug: string
          organization_name?: string | null
          position?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          magnet_slug?: string
          organization_name?: string | null
          position?: string | null
        }
        Relationships: []
      }
      legal_subscriptions: {
        Row: {
          created_at: string | null
          email: string
          id: string
          is_active: boolean | null
          push_subscription: Json | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          email: string
          id?: string
          is_active?: boolean | null
          push_subscription?: Json | null
          user_id?: string | null
        }
        Update: {
          created_at?: string | null
          email?: string
          id?: string
          is_active?: boolean | null
          push_subscription?: Json | null
          user_id?: string | null
        }
        Relationships: []
      }
      legal_updates: {
        Row: {
          changes: NonNullable<Json>
          created_at: string | null
          description: string
          id: string
          is_major: boolean | null
          title: string
          version_label: string
        }
        ComputedFields: never
        Insert: {
          changes?: NonNullable<Json>
          created_at?: string | null
          description: string
          id?: string
          is_major?: boolean | null
          title: string
          version_label: string
        }
        Update: {
          changes?: NonNullable<Json>
          created_at?: string | null
          description?: string
          id?: string
          is_major?: boolean | null
          title?: string
          version_label?: string
        }
        Relationships: []
      }
      legal_views: {
        Row: {
          created_at: string
          id: string
          section_id: string | null
          visitor_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          section_id?: string | null
          visitor_id: string
        }
        Update: {
          created_at?: string
          id?: string
          section_id?: string | null
          visitor_id?: string
        }
        Relationships: []
      }
      linked_parent_children: {
        Row: {
          created_at: string
          id: string
          linked_at: string
          linked_by: string | null
          notes: string | null
          organization_id: string
          parent_child_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          linked_at?: string
          linked_by?: string | null
          notes?: string | null
          organization_id: string
          parent_child_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          linked_at?: string
          linked_by?: string | null
          notes?: string | null
          organization_id?: string
          parent_child_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "linked_parent_children_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "linked_parent_children_parent_child_id_fkey"
            columns: ["parent_child_id"]
            isOneToOne: false
            referencedRelation: "parent_children"
            referencedColumns: ["id"]
          },
        ]
      }
      marketing_posts: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          image_url: string | null
          organization_id: string | null
          publish_results: Json | null
          published_at: string | null
          scheduled_for: string | null
          status: string
          target_channels: string[]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by: string
          id?: string
          image_url?: string | null
          organization_id?: string | null
          publish_results?: Json | null
          published_at?: string | null
          scheduled_for?: string | null
          status?: string
          target_channels?: string[]
          title: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          image_url?: string | null
          organization_id?: string | null
          publish_results?: Json | null
          published_at?: string | null
          scheduled_for?: string | null
          status?: string
          target_channels?: string[]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "marketing_posts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_addresses: {
        Row: {
          address_type: string
          building: string | null
          city: string | null
          coordinates_lat: number | null
          coordinates_lng: number | null
          created_at: string
          district: string | null
          full_address: string
          id: string
          is_main_building: boolean | null
          metro_station: string | null
          organization_id: string
          postal_code: string | null
          region: string | null
          street: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_type?: string
          building?: string | null
          city?: string | null
          coordinates_lat?: number | null
          coordinates_lng?: number | null
          created_at?: string
          district?: string | null
          full_address: string
          id?: string
          is_main_building?: boolean | null
          metro_station?: string | null
          organization_id: string
          postal_code?: string | null
          region?: string | null
          street?: string | null
          updated_at?: string
        }
        Update: {
          address_type?: string
          building?: string | null
          city?: string | null
          coordinates_lat?: number | null
          coordinates_lng?: number | null
          created_at?: string
          district?: string | null
          full_address?: string
          id?: string
          is_main_building?: boolean | null
          metro_station?: string | null
          organization_id?: string
          postal_code?: string | null
          region?: string | null
          street?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_addresses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_api_credentials: {
        Row: {
          api_token: string
          created_at: string
          id: string
          organization_id: string
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          api_token: string
          created_at?: string
          id?: string
          organization_id: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          api_token?: string
          created_at?: string
          id?: string
          organization_id?: string
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_api_credentials_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_holidays: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          holiday_date: string
          id: string
          is_recurring: boolean | null
          name: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          holiday_date: string
          id?: string
          is_recurring?: boolean | null
          name: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          holiday_date?: string
          id?: string
          is_recurring?: boolean | null
          name?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_holidays_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_reorganizations: {
        Row: {
          created_at: string
          ekis_in: string | null
          ekis_out: string | null
          event_comments: string | null
          event_date: string | null
          event_type_name: string
          id: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          ekis_in?: string | null
          ekis_out?: string | null
          event_comments?: string | null
          event_date?: string | null
          event_type_name: string
          id?: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          ekis_in?: string | null
          ekis_out?: string | null
          event_comments?: string | null
          event_date?: string | null
          event_type_name?: string
          id?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_reorganizations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          address: string | null
          allow_employee_pricing: boolean | null
          allow_employee_publishing: boolean | null
          allow_parent_registration: boolean
          coordinates_lat: number | null
          coordinates_lng: number | null
          created_at: string
          district: string | null
          ekis_id: string | null
          email: string | null
          external_id: string | null
          full_name: string | null
          has_education_activity: boolean | null
          id: string
          is_archived: boolean | null
          is_manual: boolean
          is_published: boolean | null
          last_sync_at: string | null
          logo_url: string | null
          metro_station: string | null
          mrsd: string | null
          name: string
          parent_organization: string | null
          phone: string | null
          public_description: string | null
          public_slug: string | null
          region_id: string | null
          short_name: string | null
          status_id: number | null
          status_name: string | null
          type: string | null
          updated_at: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          allow_employee_pricing?: boolean | null
          allow_employee_publishing?: boolean | null
          allow_parent_registration?: boolean
          coordinates_lat?: number | null
          coordinates_lng?: number | null
          created_at?: string
          district?: string | null
          ekis_id?: string | null
          email?: string | null
          external_id?: string | null
          full_name?: string | null
          has_education_activity?: boolean | null
          id?: string
          is_archived?: boolean | null
          is_manual?: boolean
          is_published?: boolean | null
          last_sync_at?: string | null
          logo_url?: string | null
          metro_station?: string | null
          mrsd?: string | null
          name: string
          parent_organization?: string | null
          phone?: string | null
          public_description?: string | null
          public_slug?: string | null
          region_id?: string | null
          short_name?: string | null
          status_id?: number | null
          status_name?: string | null
          type?: string | null
          updated_at?: string
          website?: string | null
        }
        Update: {
          address?: string | null
          allow_employee_pricing?: boolean | null
          allow_employee_publishing?: boolean | null
          allow_parent_registration?: boolean
          coordinates_lat?: number | null
          coordinates_lng?: number | null
          created_at?: string
          district?: string | null
          ekis_id?: string | null
          email?: string | null
          external_id?: string | null
          full_name?: string | null
          has_education_activity?: boolean | null
          id?: string
          is_archived?: boolean | null
          is_manual?: boolean
          is_published?: boolean | null
          last_sync_at?: string | null
          logo_url?: string | null
          metro_station?: string | null
          mrsd?: string | null
          name?: string
          parent_organization?: string | null
          phone?: string | null
          public_description?: string | null
          public_slug?: string | null
          region_id?: string | null
          short_name?: string | null
          status_id?: number | null
          status_name?: string | null
          type?: string | null
          updated_at?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "organizations_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_children: {
        Row: {
          birth_date: string | null
          child_unique_id: string
          class_or_group: string | null
          created_at: string
          education_level: string | null
          full_name: string
          gender: string | null
          id: string
          notes: string | null
          parent_user_id: string
          school_name: string | null
          updated_at: string
          verification_code: string | null
        }
        ComputedFields: never
        Insert: {
          birth_date?: string | null
          child_unique_id: string
          class_or_group?: string | null
          created_at?: string
          education_level?: string | null
          full_name: string
          gender?: string | null
          id?: string
          notes?: string | null
          parent_user_id: string
          school_name?: string | null
          updated_at?: string
          verification_code?: string | null
        }
        Update: {
          birth_date?: string | null
          child_unique_id?: string
          class_or_group?: string | null
          created_at?: string
          education_level?: string | null
          full_name?: string
          gender?: string | null
          id?: string
          notes?: string | null
          parent_user_id?: string
          school_name?: string | null
          updated_at?: string
          verification_code?: string | null
        }
        Relationships: []
      }
      parent_profiles: {
        Row: {
          created_at: string
          data_processing_consent: boolean
          email: string
          email_notifications: boolean | null
          full_name: string
          id: string
          is_blocked: boolean
          notifications_enabled: boolean | null
          phone: string
          region_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data_processing_consent?: boolean
          email: string
          email_notifications?: boolean | null
          full_name: string
          id: string
          is_blocked?: boolean
          notifications_enabled?: boolean | null
          phone: string
          region_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          data_processing_consent?: boolean
          email?: string
          email_notifications?: boolean | null
          full_name?: string
          id?: string
          is_blocked?: boolean
          notifications_enabled?: boolean | null
          phone?: string
          region_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_profiles_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_test_questions: {
        Row: {
          created_at: string
          dimension: string
          id: string
          is_inverted: boolean
          question_number: number
          question_text: string
          test_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          dimension: string
          id?: string
          is_inverted?: boolean
          question_number: number
          question_text: string
          test_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          dimension?: string
          id?: string
          is_inverted?: boolean
          question_number?: number
          question_text?: string
          test_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_test_questions_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "parent_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_test_results: {
        Row: {
          answers: NonNullable<Json>
          child_id: string
          completed_at: string
          created_at: string
          id: string
          is_completed: boolean
          is_visible_to_specialists: boolean
          parent_user_id: string
          recommendations: Json | null
          result_label: string
          result_type: string
          risk_level: string | null
          scores: NonNullable<Json>
          test_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          child_id: string
          completed_at?: string
          created_at?: string
          id?: string
          is_completed?: boolean
          is_visible_to_specialists?: boolean
          parent_user_id: string
          recommendations?: Json | null
          result_label: string
          result_type: string
          risk_level?: string | null
          scores: NonNullable<Json>
          test_id: string
          updated_at?: string
        }
        Update: {
          answers?: NonNullable<Json>
          child_id?: string
          completed_at?: string
          created_at?: string
          id?: string
          is_completed?: boolean
          is_visible_to_specialists?: boolean
          parent_user_id?: string
          recommendations?: Json | null
          result_label?: string
          result_type?: string
          risk_level?: string | null
          scores?: NonNullable<Json>
          test_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "parent_test_results_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "parent_children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "parent_test_results_test_id_fkey"
            columns: ["test_id"]
            isOneToOne: false
            referencedRelation: "parent_tests"
            referencedColumns: ["id"]
          },
        ]
      }
      parent_tests: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          scientific_basis: string | null
          scoring_config: Json | null
          slug: string
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          scientific_basis?: string | null
          scoring_config?: Json | null
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          scientific_basis?: string | null
          scoring_config?: Json | null
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      payment_logs: {
        Row: {
          amount: number | null
          created_at: string | null
          event_type: string
          id: string
          payment_id: string
          processed: boolean | null
          raw_data: Json | null
          status: string
          subscription_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          created_at?: string | null
          event_type: string
          id?: string
          payment_id: string
          processed?: boolean | null
          raw_data?: Json | null
          status: string
          subscription_id?: string | null
        }
        Update: {
          amount?: number | null
          created_at?: string | null
          event_type?: string
          id?: string
          payment_id?: string
          processed?: boolean | null
          raw_data?: Json | null
          status?: string
          subscription_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payment_logs_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      positions: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          achievements: string | null
          avatar_url: string | null
          certificate_images: Json | null
          consultation_duration: number | null
          consultation_price: number | null
          created_at: string
          education: string | null
          education_entries: Json | null
          email: string
          email_notifications: boolean | null
          full_name: string
          id: string
          is_blocked: boolean
          is_private_practice: boolean | null
          is_published: boolean | null
          notifications_enabled: boolean | null
          online_payment_enabled: boolean | null
          organization_id: string | null
          payment_mode: string | null
          phone: string
          position_id: string
          public_bio: string | null
          public_photo_url: string | null
          public_slug: string | null
          region_id: string
          session_packages: Json | null
          show_pricing: boolean | null
          specializations: string[] | null
          updated_at: string
          work_directions: string[] | null
          work_district: string | null
          work_experience: string | null
          work_format: string | null
        }
        ComputedFields: never
        Insert: {
          achievements?: string | null
          avatar_url?: string | null
          certificate_images?: Json | null
          consultation_duration?: number | null
          consultation_price?: number | null
          created_at?: string
          education?: string | null
          education_entries?: Json | null
          email: string
          email_notifications?: boolean | null
          full_name: string
          id: string
          is_blocked?: boolean
          is_private_practice?: boolean | null
          is_published?: boolean | null
          notifications_enabled?: boolean | null
          online_payment_enabled?: boolean | null
          organization_id?: string | null
          payment_mode?: string | null
          phone: string
          position_id: string
          public_bio?: string | null
          public_photo_url?: string | null
          public_slug?: string | null
          region_id: string
          session_packages?: Json | null
          show_pricing?: boolean | null
          specializations?: string[] | null
          updated_at?: string
          work_directions?: string[] | null
          work_district?: string | null
          work_experience?: string | null
          work_format?: string | null
        }
        Update: {
          achievements?: string | null
          avatar_url?: string | null
          certificate_images?: Json | null
          consultation_duration?: number | null
          consultation_price?: number | null
          created_at?: string
          education?: string | null
          education_entries?: Json | null
          email?: string
          email_notifications?: boolean | null
          full_name?: string
          id?: string
          is_blocked?: boolean
          is_private_practice?: boolean | null
          is_published?: boolean | null
          notifications_enabled?: boolean | null
          online_payment_enabled?: boolean | null
          organization_id?: string | null
          payment_mode?: string | null
          phone?: string
          position_id?: string
          public_bio?: string | null
          public_photo_url?: string | null
          public_slug?: string | null
          region_id?: string
          session_packages?: Json | null
          show_pricing?: boolean | null
          specializations?: string[] | null
          updated_at?: string
          work_directions?: string[] | null
          work_district?: string | null
          work_experience?: string | null
          work_format?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: false
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_region_id_fkey"
            columns: ["region_id"]
            isOneToOne: false
            referencedRelation: "regions"
            referencedColumns: ["id"]
          },
        ]
      }
      protocol_checklist_items: {
        Row: {
          block: string
          block_order: number
          checklist_item_id: string
          created_at: string
          description: string
          education_level_do: boolean
          education_level_noo: boolean
          education_level_oo: boolean
          education_level_soo: boolean
          id: string
          is_disabled: boolean
          score_0_label: string | null
          score_1_label: string | null
          subtopic: string
          subtopic_order: number
          topic: string
          topic_order: number
          updated_at: string
          weight: number
        }
        ComputedFields: never
        Insert: {
          block: string
          block_order: number
          checklist_item_id: string
          created_at?: string
          description: string
          education_level_do?: boolean
          education_level_noo?: boolean
          education_level_oo?: boolean
          education_level_soo?: boolean
          id?: string
          is_disabled?: boolean
          score_0_label?: string | null
          score_1_label?: string | null
          subtopic: string
          subtopic_order: number
          topic: string
          topic_order: number
          updated_at?: string
          weight?: number
        }
        Update: {
          block?: string
          block_order?: number
          checklist_item_id?: string
          created_at?: string
          description?: string
          education_level_do?: boolean
          education_level_noo?: boolean
          education_level_oo?: boolean
          education_level_soo?: boolean
          id?: string
          is_disabled?: boolean
          score_0_label?: string | null
          score_1_label?: string | null
          subtopic?: string
          subtopic_order?: number
          topic?: string
          topic_order?: number
          updated_at?: string
          weight?: number
        }
        Relationships: []
      }
      protocols: {
        Row: {
          checklist_data: Json | null
          child_birth_date: string | null
          child_name: string
          completion_percentage: number | null
          consultation_reason: string | null
          consultation_type: string
          created_at: string
          education_level: string
          id: string
          is_ready: boolean | null
          meeting_type: string | null
          organization_id: string | null
          ppk_number: string | null
          protocol_data: Json | null
          sequence_number: number
          session_topic: string | null
          status: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          checklist_data?: Json | null
          child_birth_date?: string | null
          child_name: string
          completion_percentage?: number | null
          consultation_reason?: string | null
          consultation_type: string
          created_at?: string
          education_level: string
          id?: string
          is_ready?: boolean | null
          meeting_type?: string | null
          organization_id?: string | null
          ppk_number?: string | null
          protocol_data?: Json | null
          sequence_number?: number
          session_topic?: string | null
          status?: string | null
          updated_at?: string
        }
        Update: {
          checklist_data?: Json | null
          child_birth_date?: string | null
          child_name?: string
          completion_percentage?: number | null
          consultation_reason?: string | null
          consultation_type?: string
          created_at?: string
          education_level?: string
          id?: string
          is_ready?: boolean | null
          meeting_type?: string | null
          organization_id?: string | null
          ppk_number?: string | null
          protocol_data?: Json | null
          sequence_number?: number
          session_topic?: string | null
          status?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "protocols_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          device_info: Json | null
          endpoint: string
          id: string
          is_active: boolean
          p256dh: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          device_info?: Json | null
          endpoint: string
          id?: string
          is_active?: boolean
          p256dh: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          device_info?: Json | null
          endpoint?: string
          id?: string
          is_active?: boolean
          p256dh?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      regions: {
        Row: {
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id: string
          name: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      school_years: {
        Row: {
          created_at: string
          end_date: string
          id: string
          is_active: boolean
          label: string
          start_date: string
          updated_at: string
          value: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          end_date: string
          id?: string
          is_active?: boolean
          label: string
          start_date: string
          updated_at?: string
          value: string
        }
        Update: {
          created_at?: string
          end_date?: string
          id?: string
          is_active?: boolean
          label?: string
          start_date?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      session_children: {
        Row: {
          attendance_notes: string | null
          attended: boolean
          child_id: string
          created_at: string
          id: string
          session_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attendance_notes?: string | null
          attended?: boolean
          child_id: string
          created_at?: string
          id?: string
          session_id: string
          updated_at?: string
        }
        Update: {
          attendance_notes?: string | null
          attended?: boolean
          child_id?: string
          created_at?: string
          id?: string
          session_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "session_children_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "session_children_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      session_duration_settings: {
        Row: {
          age_from: number
          age_label: string
          age_to: number
          created_at: string
          id: string
          max_sessions_per_day: number
          max_sessions_per_week: number
          session_duration_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age_from: number
          age_label: string
          age_to: number
          created_at?: string
          id?: string
          max_sessions_per_day?: number
          max_sessions_per_week?: number
          session_duration_minutes?: number
          updated_at?: string
        }
        Update: {
          age_from?: number
          age_label?: string
          age_to?: number
          created_at?: string
          id?: string
          max_sessions_per_day?: number
          max_sessions_per_week?: number
          session_duration_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      session_payments: {
        Row: {
          amount: number
          confirmation_url: string | null
          created_at: string
          currency: string
          id: string
          metadata: Json | null
          paid_at: string | null
          payment_mode: string
          session_id: string
          specialist_id: string
          status: string
          updated_at: string
          yukassa_payment_id: string | null
        }
        ComputedFields: never
        Insert: {
          amount: number
          confirmation_url?: string | null
          created_at?: string
          currency?: string
          id?: string
          metadata?: Json | null
          paid_at?: string | null
          payment_mode?: string
          session_id: string
          specialist_id: string
          status?: string
          updated_at?: string
          yukassa_payment_id?: string | null
        }
        Update: {
          amount?: number
          confirmation_url?: string | null
          created_at?: string
          currency?: string
          id?: string
          metadata?: Json | null
          paid_at?: string | null
          payment_mode?: string
          session_id?: string
          specialist_id?: string
          status?: string
          updated_at?: string
          yukassa_payment_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "session_payments_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: true
            referencedRelation: "sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      session_statuses: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      session_types: {
        Row: {
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      sessions: {
        Row: {
          actual_duration_minutes: number | null
          cancellation_reason: string | null
          cancellation_token: string | null
          cancelled_at: string | null
          cancelled_by_parent: boolean | null
          child_id: string
          created_at: string
          created_by: string | null
          end_time: string
          id: string
          is_group: boolean
          notes: string | null
          organization_id: string | null
          protocol_id: string | null
          scheduled_date: string
          session_status_id: string
          session_type_id: string
          specialist_id: string
          start_time: string
          topic: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actual_duration_minutes?: number | null
          cancellation_reason?: string | null
          cancellation_token?: string | null
          cancelled_at?: string | null
          cancelled_by_parent?: boolean | null
          child_id: string
          created_at?: string
          created_by?: string | null
          end_time: string
          id?: string
          is_group?: boolean
          notes?: string | null
          organization_id?: string | null
          protocol_id?: string | null
          scheduled_date: string
          session_status_id: string
          session_type_id: string
          specialist_id: string
          start_time: string
          topic?: string | null
          updated_at?: string
        }
        Update: {
          actual_duration_minutes?: number | null
          cancellation_reason?: string | null
          cancellation_token?: string | null
          cancelled_at?: string | null
          cancelled_by_parent?: boolean | null
          child_id?: string
          created_at?: string
          created_by?: string | null
          end_time?: string
          id?: string
          is_group?: boolean
          notes?: string | null
          organization_id?: string | null
          protocol_id?: string | null
          scheduled_date?: string
          session_status_id?: string
          session_type_id?: string
          specialist_id?: string
          start_time?: string
          topic?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sessions_child_id_fkey"
            columns: ["child_id"]
            isOneToOne: false
            referencedRelation: "children"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_protocol_id_fkey"
            columns: ["protocol_id"]
            isOneToOne: false
            referencedRelation: "protocols"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_session_status_id_fkey"
            columns: ["session_status_id"]
            isOneToOne: false
            referencedRelation: "session_statuses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_session_type_id_fkey"
            columns: ["session_type_id"]
            isOneToOne: false
            referencedRelation: "session_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sessions_specialist_id_fkey"
            columns: ["specialist_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      specialist_goals: {
        Row: {
          created_at: string
          created_by: string | null
          current_value: number
          goal_name: string
          goal_type: string
          id: string
          is_active: boolean
          notes: string | null
          organization_id: string | null
          period_end: string
          period_start: string
          period_type: string
          target_value: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          current_value?: number
          goal_name: string
          goal_type: string
          id?: string
          is_active?: boolean
          notes?: string | null
          organization_id?: string | null
          period_end: string
          period_start: string
          period_type?: string
          target_value?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          current_value?: number
          goal_name?: string
          goal_type?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          organization_id?: string | null
          period_end?: string
          period_start?: string
          period_type?: string
          target_value?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_goals_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      specialist_payment_settings: {
        Row: {
          created_at: string
          id: string
          is_configured: boolean
          online_payment_enabled: boolean
          payment_mode: string
          updated_at: string
          user_id: string
          yukassa_secret_key: string | null
          yukassa_shop_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_configured?: boolean
          online_payment_enabled?: boolean
          payment_mode?: string
          updated_at?: string
          user_id: string
          yukassa_secret_key?: string | null
          yukassa_shop_id?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          is_configured?: boolean
          online_payment_enabled?: boolean
          payment_mode?: string
          updated_at?: string
          user_id?: string
          yukassa_secret_key?: string | null
          yukassa_shop_id?: string | null
        }
        Relationships: []
      }
      specialist_rates: {
        Row: {
          created_at: string
          id: string
          notes: string | null
          organization_id: string
          rate: number
          set_by: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          notes?: string | null
          organization_id: string
          rate?: number
          set_by?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          notes?: string | null
          organization_id?: string
          rate?: number
          set_by?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_rates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      specialist_workload_settings: {
        Row: {
          created_at: string
          hours_per_rate: number
          id: string
          max_hours_per_day: number
          max_hours_per_week: number
          max_hours_per_year: number
          position_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          hours_per_rate?: number
          id?: string
          max_hours_per_day?: number
          max_hours_per_week?: number
          max_hours_per_year?: number
          position_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          hours_per_rate?: number
          id?: string
          max_hours_per_day?: number
          max_hours_per_week?: number
          max_hours_per_year?: number
          position_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "specialist_workload_settings_position_id_fkey"
            columns: ["position_id"]
            isOneToOne: true
            referencedRelation: "positions"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_requests: {
        Row: {
          admin_notes: string | null
          amount: number
          contact_person: string
          created_at: string | null
          email: string
          id: string
          inn: string
          kpp: string | null
          legal_address: string
          organization_name: string
          phone: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          subscription_type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          contact_person: string
          created_at?: string | null
          email: string
          id?: string
          inn: string
          kpp?: string | null
          legal_address: string
          organization_name: string
          phone: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          subscription_type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          contact_person?: string
          created_at?: string | null
          email?: string
          id?: string
          inn?: string
          kpp?: string | null
          legal_address?: string
          organization_name?: string
          phone?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          subscription_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          admin_notes: string | null
          amount: number
          created_at: string | null
          end_date: string | null
          id: string
          legal_entity_data: Json | null
          organization_id: string | null
          payment_id: string | null
          payment_type: string
          reminder_1day_sent: boolean | null
          reminder_3days_sent: boolean | null
          reminder_7days_sent: boolean | null
          start_date: string | null
          status: string
          subscription_type: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          amount: number
          created_at?: string | null
          end_date?: string | null
          id?: string
          legal_entity_data?: Json | null
          organization_id?: string | null
          payment_id?: string | null
          payment_type: string
          reminder_1day_sent?: boolean | null
          reminder_3days_sent?: boolean | null
          reminder_7days_sent?: boolean | null
          start_date?: string | null
          status?: string
          subscription_type: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          admin_notes?: string | null
          amount?: number
          created_at?: string | null
          end_date?: string | null
          id?: string
          legal_entity_data?: Json | null
          organization_id?: string | null
          payment_id?: string | null
          payment_type?: string
          reminder_1day_sent?: boolean | null
          reminder_3days_sent?: boolean | null
          reminder_7days_sent?: boolean | null
          start_date?: string | null
          status?: string
          subscription_type?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      system_settings: {
        Row: {
          description: string | null
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          description?: string | null
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      telegram_bot_state: {
        Row: {
          id: number
          update_offset: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          id: number
          update_offset?: number
          updated_at?: string
        }
        Update: {
          id?: number
          update_offset?: number
          updated_at?: string
        }
        Relationships: []
      }
      telegram_chat_links: {
        Row: {
          chat_id: number
          created_at: string
          first_name: string | null
          id: string
          is_active: boolean
          link_code: string
          link_type: string
          linked_at: string | null
          parent_user_id: string | null
          updated_at: string
          user_id: string | null
          username: string | null
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          link_code: string
          link_type?: string
          linked_at?: string | null
          parent_user_id?: string | null
          updated_at?: string
          user_id?: string | null
          username?: string | null
        }
        Update: {
          chat_id?: number
          created_at?: string
          first_name?: string | null
          id?: string
          is_active?: boolean
          link_code?: string
          link_type?: string
          linked_at?: string | null
          parent_user_id?: string | null
          updated_at?: string
          user_id?: string | null
          username?: string | null
        }
        Relationships: []
      }
      telegram_messages: {
        Row: {
          chat_id: number
          created_at: string
          processed: boolean
          processing_result: string | null
          raw_update: NonNullable<Json>
          text: string | null
          update_id: number
          username: string | null
        }
        ComputedFields: never
        Insert: {
          chat_id: number
          created_at?: string
          processed?: boolean
          processing_result?: string | null
          raw_update: NonNullable<Json>
          text?: string | null
          update_id: number
          username?: string | null
        }
        Update: {
          chat_id?: number
          created_at?: string
          processed?: boolean
          processing_result?: string | null
          raw_update?: NonNullable<Json>
          text?: string | null
          update_id?: number
          username?: string | null
        }
        Relationships: []
      }
      telegram_notifications_queue: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_text: string
          metadata: Json | null
          notification_type: string
          parse_mode: string | null
          recipient_chat_id: number | null
          recipient_parent_id: string | null
          recipient_user_id: string | null
          sent_at: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_text: string
          metadata?: Json | null
          notification_type: string
          parse_mode?: string | null
          recipient_chat_id?: number | null
          recipient_parent_id?: string | null
          recipient_user_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_text?: string
          metadata?: Json | null
          notification_type?: string
          parse_mode?: string | null
          recipient_chat_id?: number | null
          recipient_parent_id?: string | null
          recipient_user_id?: string | null
          sent_at?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_read_news: {
        Row: {
          news_id: string
          read_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          news_id: string
          read_at?: string | null
          user_id: string
        }
        Update: {
          news_id?: string
          read_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_read_news_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "blog_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      work_schedules: {
        Row: {
          created_at: string
          friday_end: string | null
          friday_start: string | null
          id: string
          monday_end: string | null
          monday_start: string | null
          notes: string | null
          organization_id: string
          saturday_end: string | null
          saturday_start: string | null
          sunday_end: string | null
          sunday_start: string | null
          thursday_end: string | null
          thursday_start: string | null
          tuesday_end: string | null
          tuesday_start: string | null
          updated_at: string
          user_id: string
          wednesday_end: string | null
          wednesday_start: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          friday_end?: string | null
          friday_start?: string | null
          id?: string
          monday_end?: string | null
          monday_start?: string | null
          notes?: string | null
          organization_id: string
          saturday_end?: string | null
          saturday_start?: string | null
          sunday_end?: string | null
          sunday_start?: string | null
          thursday_end?: string | null
          thursday_start?: string | null
          tuesday_end?: string | null
          tuesday_start?: string | null
          updated_at?: string
          user_id: string
          wednesday_end?: string | null
          wednesday_start?: string | null
        }
        Update: {
          created_at?: string
          friday_end?: string | null
          friday_start?: string | null
          id?: string
          monday_end?: string | null
          monday_start?: string | null
          notes?: string | null
          organization_id?: string
          saturday_end?: string | null
          saturday_start?: string | null
          sunday_end?: string | null
          sunday_start?: string | null
          thursday_end?: string | null
          thursday_start?: string | null
          tuesday_end?: string | null
          tuesday_start?: string | null
          updated_at?: string
          user_id?: string
          wednesday_end?: string | null
          wednesday_start?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "work_schedules_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      assign_parent_role: { Args: { _user_id: string }; Returns: undefined }
      create_registration_organization: {
        Args: { p_name: string; p_region_id: string }
        Returns: string
      }
      generate_child_credentials: {
        Args: { p_parent_child_id: string }
        Returns: {
          login: string
          password: string
        }[]
      }
      generate_protocol_number: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_telegram_link_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      generate_verification_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_approved_blog_comments: {
        Args: { p_post_id: string }
        Returns: {
          author_name: string
          content: string
          created_at: string
          id: string
          is_author_reply: boolean
          parent_id: string
          post_id: string
        }[]
      }
      get_blog_analytics: {
        Args: Record<PropertyKey, never>
        Returns: {
          clicks_total: number
          ctr: number
          post_slug: string
          total_views: number
          unique_views: number
          views_30d: number
          views_7d: number
        }[]
      }
      get_blog_post_like_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          likes: number
          post_slug: string
        }[]
      }
      get_blog_sources: {
        Args: { _slug?: string }
        Returns: {
          source: string
          unique_views: number
          views: number
        }[]
      }
      get_blog_top_links: {
        Args: { _limit?: number; _slug?: string }
        Returns: {
          clicks: number
          link_type: string
          url: string
        }[]
      }
      get_blog_totals: {
        Args: Record<PropertyKey, never>
        Returns: {
          clicks_total: number
          comment_likes: number
          post_likes: number
          total_views: number
          unique_visitors: number
          views_7d: number
        }[]
      }
      get_blog_view_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          post_slug: string
          total_views: number
          unique_views: number
        }[]
      }
      get_blog_views_timeseries: {
        Args: { _days?: number; _slug?: string }
        Returns: {
          day: string
          unique_views: number
          views: number
        }[]
      }
      get_guest_blog_rating: {
        Args: { p_slug: string; p_token: string }
        Returns: {
          liked: boolean
          total: number
        }[]
      }
      get_legal_view_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          section_id: string
          total_views: number
          unique_views: number
        }[]
      }
      get_organization_subscription_end_date: {
        Args: { _user_id: string }
        Returns: string
      }
      get_organizations_directory: {
        Args: { _region_id?: string }
        Returns: {
          district: string
          external_id: string
          id: string
          is_manual: boolean
          name: string
          region_id: string
          type: string
        }[]
      }
      get_user_organization: { Args: { _user_id: string }; Returns: string }
      get_user_organization_id: { Args: { user_id: string }; Returns: string }
      get_user_region: { Args: { _user_id: string }; Returns: string }
      has_active_subscription: { Args: { _user_id: string }; Returns: boolean }
      has_any_role: { Args: { _user_id: string }; Returns: boolean }
      has_organization_subscription: {
        Args: { _user_id: string }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      set_guest_blog_rating: {
        Args: { p_liked: boolean; p_slug: string; p_token: string }
        Returns: {
          liked: boolean
          total: number
        }[]
      }
      show_limit: { Args: Record<PropertyKey, never>; Returns: number }
      show_trgm: { Args: { "": string }; Returns: string[] }
      submit_contact_request: {
        Args: {
          p_consent: boolean
          p_email: string
          p_full_name: string
          p_message: string
        }
        Returns: string
      }
    }
    Enums: {
      app_role:
        | "admin"
        | "regional_operator"
        | "user"
        | "organization_admin"
        | "director"
        | "parent"
        | "private_specialist"
      blog_category: "specialists" | "admins" | "parents" | "news"
      blog_comment_status: "pending" | "approved" | "rejected" | "spam"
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
      app_role: [
        "admin",
        "regional_operator",
        "user",
        "organization_admin",
        "director",
        "parent",
        "private_specialist",
      ],
      blog_category: ["specialists", "admins", "parents", "news"],
      blog_comment_status: ["pending", "approved", "rejected", "spam"],
    },
  },
} as const
