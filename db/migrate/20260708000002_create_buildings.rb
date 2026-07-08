class CreateBuildings < ActiveRecord::Migration[7.1]
  def change
    create_table :buildings do |t|
      t.references :property, null: false, foreign_key: true
      t.string :name, null: false
      t.string :building_code
      t.text :description
      t.string :status, default: 'active'

      t.timestamps
    end
  end
end
