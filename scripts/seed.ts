/**
 * Seed Script — Run with: npx tsx scripts/seed.ts
 *
 * Creates the initial admin user in the database.
 * Also seeds sample projects and certifications.
 */

import { createClient } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import { loadEnvConfig } from '@next/env';

// Load environment variables from .env file
loadEnvConfig(process.cwd());

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || '';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY || '';

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false },
});

async function seed() {
  console.log('🌱 Seeding SRS Engineers database...\n');

  // 1. Create admin user
  const adminEmail = 'admin@srsengineers.info';
  const adminPassword = 'admin123';
  const passwordHash = await bcrypt.hash(adminPassword, 10);

  const { data: existingAdmin } = await supabase
    .from('admins')
    .select('id')
    .eq('email', adminEmail)
    .maybeSingle();

  if (existingAdmin) {
    console.log('  ⏭️  Admin user already exists, skipping.');
  } else {
    const { error } = await supabase.from('admins').insert({
      name: 'SRS Admin',
      email: adminEmail,
      password_hash: passwordHash,
      role: 'super_admin',
    });

    if (error) {
      console.error('  ❌ Failed to create admin:', error.message);
    } else {
      console.log(`  ✅ Admin user created: ${adminEmail} / ${adminPassword}`);
    }
  }

  // 2. Seed sample projects from PDF brochure
  const projects = [
    {
      title: 'Baramati Government Hospital, Baramati',
      slug: 'baramati-government-hospital',
      location: 'Baramati, Pune',
      project_value: '₹3.5 Cr',
      work_type: 'Hospital Electrification',
      client_name: 'V Cube Engineering Pvt Ltd',
      description: 'Internal Electrification consisting of conducting, wiring, fittings, and maintenance. Testing and commissioning of 33 KV High Tension Panels with reports, and Low Tension Cable Laying with termination.',
      image: 'hospital',
      featured: true,
    },
    {
      title: 'Sasoon Hospital, Pune',
      slug: 'sasoon-hospital-pune',
      location: 'Pune, Maharashtra',
      project_value: '₹4.2 Cr',
      work_type: 'Substation & Electrification',
      client_name: 'V Cube Engineering Pvt Ltd, Sanjivani Electricals',
      description: 'Internal Electrification consisting of conduiting, wiring, fittings, and maintenance. Installation of Substation HT & LT Panel (1250 KVA, 4 nos), Diesel Generators (DG) installations, and Street Light Pole Installation and commissioning.',
      image: 'substation3',
      featured: true,
    },
    {
      title: 'Amar Madhuban Tech Park, Pune',
      slug: 'amar-madhuban-tech-park',
      location: 'Pune, Maharashtra',
      project_value: '₹5.8 Cr',
      work_type: 'Substation & AMC',
      client_name: 'Madhuban Inn Pvt Ltd, Shalaka Infra tech Pvt Ltd',
      description: 'Supply, installation, testing, and commissioning of 22 KV Solar HT & LT Substation equipment. Cafeteria electrical designing and light fixtures, HT & LT electrical equipment AMC contract, installation of 630 KVA Diesel Generators (3 nos), and overhead to underground 22 KV line shifting work.',
      image: 'it-park',
      featured: true,
    },
    {
      title: 'Nalstop Metro Station, Pune',
      slug: 'nalstop-metro-station',
      location: 'Pune, Maharashtra',
      project_value: '₹2.5 Cr',
      work_type: 'Metro Infrastructure',
      client_name: 'Vikram Infratech Developers Pvt Ltd',
      description: 'Supply, installation, testing, and commissioning of 22 KV Ring Main Unit (RMU) HT Panels (1 nos) and commissioning of 22 KV Ring Main Unit (2 nos).',
      image: 'metro',
      featured: false,
    },
    {
      title: 'Cold Storage, Shikrapur',
      slug: 'cold-storage-shikrapur',
      location: 'Shikrapur, Pune',
      project_value: '₹1.8 Cr',
      work_type: 'Industrial Electrification',
      client_name: 'White castle Infra LLP',
      description: 'Designing of HT to LT Electrification, commissioning of LT Panels, and supply and laying of cables with complete internal and external electrification.',
      image: 'industrial',
      featured: false,
    },
    {
      title: 'Wagholi Fire Station, Pune',
      slug: 'wagholi-fire-station-pune',
      location: 'Wagholi, Pune',
      project_value: '₹1.2 Cr',
      work_type: 'Government Electrification',
      client_name: 'Government of Maharashtra',
      description: 'Internal electrification of staff quarters and office building, along with street light pole installations.',
      image: 'government',
      featured: false,
    },
    {
      title: 'Koregaon Park Police Station, Pune',
      slug: 'koregaon-park-police-station',
      location: 'Pune, Maharashtra',
      project_value: '₹0.9 Cr',
      work_type: 'Government Electrification',
      client_name: 'Government of Maharashtra',
      description: 'Internal electrification and LT supply termination work for the police station building.',
      image: 'government',
      featured: false,
    },
    {
      title: 'IISER, Pune',
      slug: 'iiser-pune-renovation',
      location: 'Pune, Maharashtra',
      project_value: '₹1.5 Cr',
      work_type: 'Renovation & Landscaping',
      client_name: 'IISER Pune',
      description: 'Guest House renovation with landscape electrification and earthing prepared for the Prime Minister Visit at IISER, Pune.',
      image: 'testing',
      featured: false,
    },
    {
      title: 'Yerwada Jail Staff Quarters, Pune',
      slug: 'yerwada-jail-staff-quarters',
      location: 'Pune, Maharashtra',
      project_value: '₹1.1 Cr',
      work_type: 'Government Electrification',
      client_name: 'Government of Maharashtra',
      description: 'Staff quarters internal electrification work and cable termination.',
      image: 'government',
      featured: false,
    },
  ];

  for (const p of projects) {
    const { data: existing } = await supabase.from('projects').select('id').eq('slug', p.slug).maybeSingle();
    if (existing) continue;

    const { error } = await supabase.from('projects').insert(p);
    if (error) {
      console.error(`  ❌ Failed to seed project "${p.title}":`, error.message);
    } else {
      console.log(`  ✅ Project: ${p.title}`);
    }
  }

  // 3. Seed sample certifications
  const certs = [
    { title: 'Electrical Contractor License - Class A', issuer: 'Government of Maharashtra', year: '2008' },
    { title: 'ISO 9001:2015 Certification', issuer: 'Bureau Veritas', year: '2015' },
    { title: 'MSME Registration Certificate', issuer: 'Government of India', year: '2010' },
    { title: 'CPWD Contractor License - Class I', issuer: 'CPWD, Government of India', year: '2012' },
  ];

  for (const c of certs) {
    const { data: existing } = await supabase.from('certifications').select('id').eq('title', c.title).maybeSingle();
    if (existing) continue;

    const { error } = await supabase.from('certifications').insert(c);
    if (error) {
      console.error(`  ❌ Failed to seed cert "${c.title}":`, error.message);
    } else {
      console.log(`  ✅ Certification: ${c.title}`);
    }
  }

  console.log('\n✅ Seeding complete!');
  console.log('\n📋 Admin Login:');
  console.log(`   Email: ${adminEmail}`);
  console.log(`   Password: ${adminPassword}`);
  console.log('\n⚠️  Change the admin password after first login!');
}

seed().catch(console.error);
