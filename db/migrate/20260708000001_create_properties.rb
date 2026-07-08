class CreateProperties < ActiveRecord::Migration[7.1]
  def change
    create_table :properties do |t|
      t.string :code, null: false
      t.string :name, null: false
      t.text :description
      t.string :country
      t.string :state
      t.string :city
      t.string :address
      t.string :zipcode
      t.string :status, default: 'active'

      t.timestamps
    end
    add_index :properties, :code, unique: true
  end
end
