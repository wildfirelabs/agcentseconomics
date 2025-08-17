import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { transformFormDataToDB, transformDBDataToForm } from '../utils/cattleDataUtils'

export const useCattleGroups = () => {
  const [cattleGroups, setCattleGroups] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Fetch all cattle groups with related data
  const fetchCattleGroups = async () => {
    try {
      setLoading(true)
      const { data, error } = await supabase
        .from('cattle_groups')
        .select(`
          *,
          cattle_inventory (*),
          cattle_breeding (*),
          cattle_dry_lot (*),
          cattle_weaning_weight (*),
          cattle_cull_sale (*)
        `)
        .order('created_at', { ascending: false })

      if (error) throw error
      
      // Transform the data to the expected format
      const transformedData = data ? data.map(transformDBDataToForm) : []
      setCattleGroups(transformedData)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // Create new cattle group with all related data
  const createCattleGroup = async (formData) => {
    try {
      const { mainData, initialInventory, breeding, dryLot, weaningWeight, cullSale } = transformFormDataToDB(formData)

      // Start a transaction
      const { data: groupData, error: groupError } = await supabase
        .from('cattle_groups')
        .insert([mainData])
        .select()
        .single()

      if (groupError) throw groupError

      const groupId = groupData.id

      // Insert related data
      const promises = []

      // Insert inventory data
      if (initialInventory.length > 0) {
        const inventoryData = initialInventory.map(item => ({
          ...item,
          cattle_group_id: groupId
        }))
        promises.push(supabase.from('cattle_inventory').insert(inventoryData))
      }

      // Insert breeding data
      if (breeding) {
        promises.push(supabase.from('cattle_breeding').insert([{
          ...breeding,
          cattle_group_id: groupId
        }]))
      }

      // Insert dry lot data
      if (dryLot) {
        promises.push(supabase.from('cattle_dry_lot').insert([{
          ...dryLot,
          cattle_group_id: groupId
        }]))
      }

      // Insert weaning weight data
      if (weaningWeight.length > 0) {
        const weaningData = weaningWeight.map(item => ({
          ...item,
          cattle_group_id: groupId
        }))
        promises.push(supabase.from('cattle_weaning_weight').insert(weaningData))
      }

      // Insert cull/sale data
      if (cullSale) {
        promises.push(supabase.from('cattle_cull_sale').insert([{
          ...cullSale,
          cattle_group_id: groupId
        }]))
      }

      await Promise.all(promises)
      await fetchCattleGroups() // Refresh the list
      return groupData
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // Update existing cattle group
  const updateCattleGroup = async (id, formData) => {
    try {
      const { mainData, initialInventory, breeding, dryLot, weaningWeight, cullSale } = transformFormDataToDB(formData)

      // Update main group data
      const { data: groupData, error: groupError } = await supabase
        .from('cattle_groups')
        .update(mainData)
        .eq('id', id)
        .select()
        .single()

      if (groupError) throw groupError

      // Update related data
      const promises = []

      // Update inventory data
      if (initialInventory) {
        // Delete existing inventory and insert new
        await supabase.from('cattle_inventory').delete().eq('cattle_group_id', id)
        if (initialInventory.length > 0) {
          const inventoryData = initialInventory.map(item => ({
            ...item,
            cattle_group_id: id
          }))
          promises.push(supabase.from('cattle_inventory').insert(inventoryData))
        }
      }

      // Update breeding data
      if (breeding) {
        promises.push(supabase.from('cattle_breeding').upsert([{
          ...breeding,
          cattle_group_id: id
        }]))
      }

      // Update dry lot data
      if (dryLot) {
        promises.push(supabase.from('cattle_dry_lot').upsert([{
          ...dryLot,
          cattle_group_id: id
        }]))
      }

      // Update weaning weight data
      if (weaningWeight) {
        await supabase.from('cattle_weaning_weight').delete().eq('cattle_group_id', id)
        if (weaningWeight.length > 0) {
          const weaningData = weaningWeight.map(item => ({
            ...item,
            cattle_group_id: id
          }))
          promises.push(supabase.from('cattle_weaning_weight').insert(weaningData))
        }
      }

      // Update cull/sale data
      if (cullSale) {
        promises.push(supabase.from('cattle_cull_sale').upsert([{
          ...cullSale,
          cattle_group_id: id
        }]))
      }

      await Promise.all(promises)
      await fetchCattleGroups() // Refresh the list
      return groupData
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // Delete cattle group (cascade will handle related data)
  const deleteCattleGroup = async (id) => {
    try {
      const { error } = await supabase
        .from('cattle_groups')
        .delete()
        .eq('id', id)

      if (error) throw error
      await fetchCattleGroups() // Refresh the list
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  // Get single cattle group by ID with all related data
  const getCattleGroup = async (id) => {
    try {
      const { data, error } = await supabase
        .from('cattle_groups')
        .select(`
          *,
          cattle_inventory (*),
          cattle_breeding (*),
          cattle_dry_lot (*),
          cattle_weaning_weight (*),
          cattle_cull_sale (*)
        `)
        .eq('id', id)
        .single()

      if (error) throw error

      // Transform the data back to the expected format
      if (data) {
        return transformDBDataToForm(data)
      }
      return null
    } catch (err) {
      setError(err.message)
      throw err
    }
  }

  useEffect(() => {
    fetchCattleGroups()
  }, [])

  return {
    cattleGroups,
    loading,
    error,
    fetchCattleGroups,
    createCattleGroup,
    updateCattleGroup,
    deleteCattleGroup,
    getCattleGroup
  }
}
