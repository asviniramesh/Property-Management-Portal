class CreateUnitCategories < ActiveRecord::Migration[7.1]
  def change
    create_table :unit_categories do |t|
      t.string :name, null: false

      t.timestamps
    end
  end
end
