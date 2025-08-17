import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://totmlcmttiqikcosgwzz.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRvdG1sY210dGlxaWtjb3Nnd3p6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU0MTM5MDksImV4cCI6MjA3MDk4OTkwOX0.MuLcrRx02ek6dSa2pv2Gajxjvfo_Ep0TpzaI99Oqnno'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
