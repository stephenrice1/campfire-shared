/**
 * Common database types shared across Campfire applications
 * These types represent only public, safe database tables and structures
 * Admin-specific tables are NOT included for security reasons
 */
/**
 * Represents the public database schema for Campfire
 * Only includes tables that are safe to share between applications
 * @interface Database
 */
export interface Database {
    public: {
        Tables: {
            /**
             * Users table - contains basic user information
             */
            users: {
                Row: {
                    id: string;
                    email: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    email: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    email?: string;
                    updated_at?: string;
                };
            };
            /**
             * User profiles table - contains additional user information
             */
            user_profiles: {
                Row: {
                    id: string;
                    user_id: string;
                    first_name?: string;
                    last_name?: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    first_name?: string;
                    last_name?: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    first_name?: string;
                    last_name?: string;
                    updated_at?: string;
                };
            };
            /**
             * Questions table - contains survey questions with improved categorization
             * Updated with new categorization system for better question management
             */
            questions: {
                Row: {
                    id: string;
                    text: string;
                    question_topic: 'work_environment' | 'career_development' | 'social_work_profession' | 'wellbeing_work_life_balance' | 'compensation_benefits';
                    measured_construct: 'attitude_belief' | 'behavior_intention' | 'feeling_emotion' | 'factual_demographic';
                    data_level: 'nominal' | 'ordinal' | 'scale';
                    selection_type: 'single_select' | 'multi_select' | 'open_text';
                    targeting_rules?: Record<string, any>;
                    is_wellbeing_question: boolean;
                    wellbeing_category_id?: string;
                    wellbeing_cycle?: number;
                    is_active: boolean;
                    created_by?: string;
                    created_at: string;
                    updated_at: string;
                    asye_day?: number;
                    question_type: "single-select" | "multi-select" | "text";
                    focus?: string;
                    response_structure?: string;
                    measured_thing?: string;
                };
                Insert: {
                    id?: string;
                    text: string;
                    question_topic: 'work_environment' | 'career_development' | 'social_work_profession' | 'wellbeing_work_life_balance' | 'compensation_benefits';
                    measured_construct: 'attitude_belief' | 'behavior_intention' | 'feeling_emotion' | 'factual_demographic';
                    data_level: 'nominal' | 'ordinal' | 'scale';
                    selection_type: 'single_select' | 'multi_select' | 'open_text';
                    targeting_rules?: Record<string, any>;
                    is_wellbeing_question?: boolean;
                    wellbeing_category_id?: string;
                    wellbeing_cycle?: number;
                    is_active?: boolean;
                    created_by?: string;
                    created_at?: string;
                    updated_at?: string;
                    asye_day?: number;
                    question_type?: "single-select" | "multi-select" | "text";
                    focus?: string;
                    response_structure?: string;
                    measured_thing?: string;
                };
                Update: {
                    id?: string;
                    text?: string;
                    question_topic?: 'work_environment' | 'career_development' | 'social_work_profession' | 'wellbeing_work_life_balance' | 'compensation_benefits';
                    measured_construct?: 'attitude_belief' | 'behavior_intention' | 'feeling_emotion' | 'factual_demographic';
                    data_level?: 'nominal' | 'ordinal' | 'scale';
                    selection_type?: 'single_select' | 'multi_select' | 'open_text';
                    targeting_rules?: Record<string, any>;
                    is_wellbeing_question?: boolean;
                    wellbeing_category_id?: string;
                    wellbeing_cycle?: number;
                    is_active?: boolean;
                    created_by?: string;
                    updated_at?: string;
                    asye_day?: number;
                    question_type?: "single-select" | "multi-select" | "text";
                    focus?: string;
                    response_structure?: string;
                    measured_thing?: string;
                };
            };
            /**
             * User responses table - contains user answers to questions
             */
            user_responses: {
                Row: {
                    id: string;
                    user_id: string;
                    question_id: string;
                    response_text?: string;
                    response_options?: string[];
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    question_id: string;
                    response_text?: string;
                    response_options?: string[];
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    question_id?: string;
                    response_text?: string;
                    response_options?: string[];
                };
            };
            /**
             * User demographics table - contains demographic information
             */
            user_demographics: {
                Row: {
                    id: string;
                    user_id: string;
                    age_range?: string;
                    location?: string;
                    profession?: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    user_id: string;
                    age_range?: string;
                    location?: string;
                    profession?: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    user_id?: string;
                    age_range?: string;
                    location?: string;
                    profession?: string;
                    updated_at?: string;
                };
            };
        };
        /**
         * Views - safe public views only
         */
        Views: {};
        /**
         * Functions - safe public functions only
         */
        Functions: {};
    };
}
/**
 * Database table names for type-safe queries
 */
export type TableName = keyof Database['public']['Tables'];
/**
 * Database table row types
 */
export type TableRow<T extends TableName> = Database['public']['Tables'][T]['Row'];
/**
 * Database table insert types
 */
export type TableInsert<T extends TableName> = Database['public']['Tables'][T]['Insert'];
/**
 * Database table update types
 */
export type TableUpdate<T extends TableName> = Database['public']['Tables'][T]['Update'];
/**
 * Question categorization types for better type safety
 */
export type QuestionTopic = 'work_environment' | 'career_development' | 'social_work_profession' | 'wellbeing_work_life_balance' | 'compensation_benefits';
export type MeasuredConstruct = 'attitude_belief' | 'behavior_intention' | 'feeling_emotion' | 'factual_demographic';
export type DataLevel = 'nominal' | 'ordinal' | 'scale';
export type SelectionType = 'single_select' | 'multi_select' | 'open_text';
/**
 * Question type alias for convenience
 */
export type Question = Database['public']['Tables']['questions']['Row'];
/**
 * Question form data type for creating/updating questions
 */
export type QuestionFormData = Database['public']['Tables']['questions']['Insert'];
/**
 * Question update data type
 */
export type QuestionUpdateData = Database['public']['Tables']['questions']['Update'];
//# sourceMappingURL=database.d.ts.map