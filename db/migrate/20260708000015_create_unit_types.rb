class CreateUnitTypes < ActiveRecord::Migration[7.1]
  def change
    create_table :unit_types do |t|
      t.references :unit_category, null: false, foreign_key: true
      t.string :name, null: false

      t.timestamps
    end
  end
end
