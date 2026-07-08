class CreateUnits < ActiveRecord::Migration[7.1]
  def change
    create_table :units do |t|
      t.references :building, null: false, foreign_key: true
      t.references :floor, null: false, foreign_key: true
      t.bigint :parent_id
      t.string :name, null: false
      t.string :unit_type
      t.decimal :unit_price, precision: 10, scale: 2
      t.integer :capacity
      t.decimal :booking_duration, precision: 8, scale: 2
      t.string :status, default: 'active'
      t.boolean :is_bookable, default: true

      t.timestamps
    end
    add_foreign_key :units, :units, column: :parent_id
  end
end
