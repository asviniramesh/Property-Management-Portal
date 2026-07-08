class CreateAmenityAttributes < ActiveRecord::Migration[7.1]
  def change
    create_table :amenity_attributes do |t|
      t.references :amenity, null: false, foreign_key: true
      t.string :attribute_name
      t.string :attribute_value

      t.timestamps
    end
  end
end
