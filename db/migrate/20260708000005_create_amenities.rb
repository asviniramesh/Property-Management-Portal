class CreateAmenities < ActiveRecord::Migration[7.1]
  def change
    create_table :amenities do |t|
      t.references :unit, null: false, foreign_key: true
      t.string :name, null: false
      t.text :description
      t.string :status, default: 'active'

      t.timestamps
    end
  end
end
