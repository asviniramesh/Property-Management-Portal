class CreateFloors < ActiveRecord::Migration[7.1]
  def change
    create_table :floors do |t|
      t.references :building, null: false, foreign_key: true
      t.integer :floor_number, null: false
      t.string :name
      t.text :description
      t.string :status, default: 'available'
      t.timestamps
    end
  end
end
