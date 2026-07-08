class CreateMaintenanceSchedules < ActiveRecord::Migration[7.1]
  def change
    create_table :maintenance_schedules do |t|
      t.references :unit, null: false, foreign_key: true
      t.date :start_date
      t.date :end_date
      t.text :reason
      t.string :status, default: 'scheduled'

      t.timestamps
    end
  end
end
