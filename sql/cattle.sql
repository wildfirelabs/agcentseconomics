-- Main cattle groups table
CREATE TABLE cattle_groups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  ownership TEXT DEFAULT 'Cow-Calf' CHECK (ownership IN ('Cow-Calf', 'Other')),
  heifer_retention DECIMAL(5,2) DEFAULT 20.0 CHECK (heifer_retention >= 0 AND heifer_retention <= 100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Initial inventory table
CREATE TABLE cattle_inventory (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cattle_group_id UUID REFERENCES cattle_groups(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('cows', 'youngCows', 'bredHeifers', 'replacementHeifers', 'calves', 'heiferCalves', 'steerCalves', 'yearlingBulls', 'bulls')),
  quantity INTEGER DEFAULT 0 CHECK (quantity >= 0),
  starting_weight INTEGER DEFAULT 0 CHECK (starting_weight >= 0),
  mature_weight INTEGER DEFAULT 0 CHECK (mature_weight >= 0),
  purchase_quantity INTEGER DEFAULT 0 CHECK (purchase_quantity >= 0),
  purchase_date TEXT,
  percent_of_cows DECIMAL(5,2) DEFAULT 0 CHECK (percent_of_cows >= 0 AND percent_of_cows <= 100),
  has_calves BOOLEAN DEFAULT false,
  UNIQUE(cattle_group_id, category)
);

-- Breeding parameters table
CREATE TABLE cattle_breeding (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cattle_group_id UUID REFERENCES cattle_groups(id) ON DELETE CASCADE UNIQUE,
  breeding_date TEXT DEFAULT '6/1',
  gestation_period INTEGER DEFAULT 283 CHECK (gestation_period > 0),
  live_calving_first_calf DECIMAL(5,2) DEFAULT 86.5 CHECK (live_calving_first_calf >= 0 AND live_calving_first_calf <= 100),
  calving_date TEXT,
  live_calving_second_calf DECIMAL(5,2) DEFAULT 80 CHECK (live_calving_second_calf >= 0 AND live_calving_second_calf <= 100),
  weaning_rate TEXT,
  live_calving_older_cows DECIMAL(5,2) DEFAULT 96.0 CHECK (live_calving_older_cows >= 0 AND live_calving_older_cows <= 100),
  pounds_weaned_per_exposed_female TEXT,
  newborn_weight INTEGER DEFAULT 75 CHECK (newborn_weight > 0),
  percent_female DECIMAL(5,2) DEFAULT 51.5 CHECK (percent_female >= 0 AND percent_female <= 100),
  calf_deaths_calving_weaning DECIMAL(5,2) DEFAULT 4 CHECK (calf_deaths_calving_weaning >= 0),
  other_death_loss DECIMAL(5,2) DEFAULT 3.5 CHECK (other_death_loss >= 0),
  time_to_weaning INTEGER DEFAULT 7 CHECK (time_to_weaning > 0)
);

-- Dry lot settings table
CREATE TABLE cattle_dry_lot (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cattle_group_id UUID REFERENCES cattle_groups(id) ON DELETE CASCADE UNIQUE,
  enabled BOOLEAN DEFAULT true,
  after_grazing_period INTEGER DEFAULT 60 CHECK (after_grazing_period >= 0),
  death_loss DECIMAL(5,2) DEFAULT 7.0 CHECK (death_loss >= 0)
);

-- Weaning weight table
CREATE TABLE cattle_weaning_weight (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cattle_group_id UUID REFERENCES cattle_groups(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('steerCalves', 'heiferCalves')),
  avg_weight INTEGER DEFAULT 0 CHECK (avg_weight >= 0),
  avg_daily_gain DECIMAL(5,2) DEFAULT 0 CHECK (avg_daily_gain >= 0),
  UNIQUE(cattle_group_id, category)
);

-- Cull/sale parameters table
CREATE TABLE cattle_cull_sale (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  cattle_group_id UUID REFERENCES cattle_groups(id) ON DELETE CASCADE UNIQUE,
  cull_cows_without_pregnancy BOOLEAN DEFAULT true,
  cull_date TEXT DEFAULT '10/14',
  cows_percent_per_year DECIMAL(5,2) DEFAULT 0 CHECK (cows_percent_per_year >= 0),
  cows_date TEXT DEFAULT '7/1',
  cows_years_of_age INTEGER DEFAULT 10 CHECK (cows_years_of_age > 0),
  mature_bulls_date TEXT DEFAULT '7/1',
  mature_bulls_years_of_age INTEGER DEFAULT 7 CHECK (mature_bulls_years_of_age > 0),
  calves_date TEXT DEFAULT '10/15'
);

-- Indexes for performance
CREATE INDEX idx_cattle_inventory_group_id ON cattle_inventory(cattle_group_id);
CREATE INDEX idx_cattle_weaning_weight_group_id ON cattle_weaning_weight(cattle_group_id);

-- Enable RLS
ALTER TABLE cattle_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE cattle_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE cattle_breeding ENABLE ROW LEVEL SECURITY;
ALTER TABLE cattle_dry_lot ENABLE ROW LEVEL SECURITY;
ALTER TABLE cattle_weaning_weight ENABLE ROW LEVEL SECURITY;
ALTER TABLE cattle_cull_sale ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Allow all operations on cattle_groups" ON cattle_groups FOR ALL USING (true);
CREATE POLICY "Allow all operations on cattle_inventory" ON cattle_inventory FOR ALL USING (true);
CREATE POLICY "Allow all operations on cattle_breeding" ON cattle_breeding FOR ALL USING (true);
CREATE POLICY "Allow all operations on cattle_dry_lot" ON cattle_dry_lot FOR ALL USING (true);
CREATE POLICY "Allow all operations on cattle_weaning_weight" ON cattle_weaning_weight FOR ALL USING (true);
CREATE POLICY "Allow all operations on cattle_cull_sale" ON cattle_cull_sale FOR ALL USING (true);

-- Update trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers
CREATE TRIGGER update_cattle_groups_updated_at
  BEFORE UPDATE ON cattle_groups
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();